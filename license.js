/* ═══════════════════════════════════════════════════════════
   LICENSE.JS — Product Key Licensing Engine
   Fayda Management / Print OS
   
   Key Format:  XXXX-XXXX-XXXX-XXXX  (16 hex digits + 3 dashes)
   Generation:  CRC32 of (shopName|maxPCs|SECRET_SALT)
                split into 4 groups of 4 upper-hex chars.
   Storage:     license.json in the app directory.
   
   HOW TO GENERATE A KEY (run once per customer):
     node license_keygen.js "Shop Name" 3
   ═══════════════════════════════════════════════════════════ */

'use strict';

const fs   = require('fs');
const path = require('path');
const os   = require('os');
const crypto = require('crypto');

// ─── CONFIGURATION ───────────────────────────────────────────
// Change this secret before shipping. Keep it private.
const SECRET_SALT = 'FaydaSystems-2025-PrintOS-v1';

// Path where the activated license is stored on this machine
let LICENSE_FILE = path.join(__dirname, 'license.json');

/**
 * Update the directory where license.json is stored.
 * Called by server.js when running inside Electron.
 * On first call, copies the bundled license to the new location.
 */
function setDataDir(dataDir) {
  const newPath = path.join(dataDir, 'license.json');
  if (newPath === LICENSE_FILE) return; // same path, nothing to do
  // Migrate: if new location has no license but old location does, copy it
  if (!fs.existsSync(newPath) && fs.existsSync(LICENSE_FILE)) {
    try {
      fs.copyFileSync(LICENSE_FILE, newPath);
      console.log('[License] Migrated license.json to', dataDir);
    } catch (err) {
      console.error('[License] Failed to migrate license.json:', err);
    }
  }
  LICENSE_FILE = newPath;
}

// ─── CRC32 (pure JS, no deps) ────────────────────────────────
function makeCRCTable() {
  let c;
  const crcTable = [];
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[n] = c;
  }
  return crcTable;
}
const CRC_TABLE = makeCRCTable();

function crc32(str) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < str.length; i++) {
    crc = CRC_TABLE[(crc ^ str.charCodeAt(i)) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0; // unsigned 32-bit
}

// ─── KEY GENERATION ──────────────────────────────────────────
/**
 * Generate a product key for a given shop name and max PC count.
 * @param {string} shopName  - e.g. "Fayda Printing"
 * @param {number} maxPCs    - e.g. 3
 * @returns {string}         - e.g. "A1B2-C3D4-E5F6-7890"
 */
function generateKey(shopName, maxPCs) {
  const payload = `${shopName.trim().toUpperCase()}|${maxPCs}|${SECRET_SALT}`;
  const hash = crc32(payload);

  // We embed maxPCs (1 byte) and a checksum into a 64-bit space:
  // [CRC32(4 bytes)] + [SHA256 first 2 bytes of payload] + [maxPCs 1 byte] + [checkByte 1 byte]
  const sha = crypto.createHash('sha256').update(payload).digest();
  const part1 = hash.toString(16).padStart(8, '0').toUpperCase();    // 8 hex = 4 bytes
  const part2 = sha.slice(0, 2).toString('hex').toUpperCase();       // 4 hex = 2 bytes
  const pcByte = (maxPCs & 0xFF).toString(16).padStart(2, '0').toUpperCase(); // 2 hex
  const checkByte = ((hash ^ maxPCs ^ sha[0]) & 0xFF).toString(16).padStart(2, '0').toUpperCase();
  const part4 = pcByte + checkByte;                                  // 4 hex = 2 bytes

  return `${part1.slice(0, 4)}-${part1.slice(4, 8)}-${part2}-${part4}`;
}

// ─── KEY VALIDATION ──────────────────────────────────────────
/**
 * Validate a key against a shop name.
 * @param {string} key       - The key entered by the user
 * @param {string} shopName  - The shop name entered by the user
 * @returns {{ valid: boolean, maxPCs: number, error?: string }}
 */
function validateKey(key, shopName) {
  if (!key || !shopName) {
    return { valid: false, error: 'Key and shop name are required.' };
  }

  const normalized = key.trim().toUpperCase().replace(/[^A-F0-9\-]/g, '');
  const parts = normalized.split('-');

  if (parts.length !== 4 || parts.some(p => p.length !== 4)) {
    return { valid: false, error: 'Invalid key format. Expected XXXX-XXXX-XXXX-XXXX.' };
  }

  const fullHex = parts.join('');             // 16 hex chars = 8 bytes
  const part4 = fullHex.slice(12, 16);        // last 4 hex = last 2 bytes
  const maxPCsHex = part4.slice(0, 2);        // first 2 hex = maxPCs byte
  const maxPCs = parseInt(maxPCsHex, 16);

  // Re-generate and compare
  const expected = generateKey(shopName, maxPCs);
  if (expected.replace(/-/g, '') !== fullHex) {
    return { valid: false, error: 'License key does not match the shop name. Check spelling.' };
  }

  return { valid: true, maxPCs };
}

// ─── MACHINE FINGERPRINT ─────────────────────────────────────
/**
 * Generate a stable machine ID from hostname + first MAC address.
 * Does not require any external dependency.
 * @returns {string} - A hex string uniquely identifying this machine.
 */
function getMachineId() {
  const hostname = os.hostname();
  const nets = os.networkInterfaces();
  let firstMac = '00:00:00:00:00:00';
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (!net.internal && net.mac && net.mac !== '00:00:00:00:00:00') {
        firstMac = net.mac;
        break;
      }
    }
    if (firstMac !== '00:00:00:00:00:00') break;
  }
  return crypto.createHash('sha256').update(`${hostname}|${firstMac}`).digest('hex').slice(0, 16);
}

// ─── LICENSE FILE I/O ────────────────────────────────────────
/**
 * Load the stored license from disk (if it exists).
 * @returns {{ shopName, key, maxPCs, activatedMachines } | null}
 */
function loadLicense() {
  if (!fs.existsSync(LICENSE_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(LICENSE_FILE, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Save the license to disk.
 */
function saveLicense(licenseData) {
  fs.writeFileSync(LICENSE_FILE, JSON.stringify(licenseData, null, 2));
}

// ─── ACTIVATION ──────────────────────────────────────────────
/**
 * Activate a product key on this machine.
 * @param {string} key       - The product key
 * @param {string} shopName  - The shop name
 * @returns {{ success: boolean, message: string, license?: object }}
 */
function activateLicense(key, shopName) {
  const result = validateKey(key, shopName);
  if (!result.valid) {
    return { success: false, message: result.error };
  }

  const machineId = getMachineId();
  const existing = loadLicense();

  let activatedMachines = [];

  if (existing && existing.key === key.trim().toUpperCase().replace(/\s/g, '')) {
    // Same key already saved — just update machine list
    activatedMachines = existing.activatedMachines || [];
  }

  if (!activatedMachines.includes(machineId)) {
    if (activatedMachines.length >= result.maxPCs) {
      return {
        success: false,
        message: `This license allows a maximum of ${result.maxPCs} PC(s). All seats are taken. Contact your administrator.`
      };
    }
    activatedMachines.push(machineId);
  }

  const licenseData = {
    shopName: shopName.trim(),
    key: key.trim().toUpperCase().replace(/\s/g, ''),
    maxPCs: result.maxPCs,
    activatedMachines,
    activatedAt: existing ? existing.activatedAt : new Date().toISOString(),
    lastActivated: new Date().toISOString()
  };

  saveLicense(licenseData);
  return { success: true, message: 'License activated successfully.', license: licenseData };
}

// ─── CHECK LICENSE ───────────────────────────────────────────
/**
 * Check if the current machine has a valid, activated license.
 * @returns {{ licensed: boolean, shopName?: string, maxPCs?: number, message?: string }}
 */
function checkLicense() {
  const license = loadLicense();
  if (!license) {
    return { licensed: false, message: 'No license found. Please activate your product key.' };
  }

  // Re-validate key integrity (in case file was tampered with)
  const result = validateKey(license.key, license.shopName);
  if (!result.valid) {
    return { licensed: false, message: 'License file is corrupted or tampered with. Please re-activate.' };
  }

  // Check this machine is in the activated list
  const machineId = getMachineId();
  if (!license.activatedMachines || !license.activatedMachines.includes(machineId)) {
    return {
      licensed: false,
      message: `This computer is not activated. Activate with your product key (${license.maxPCs} PC seat(s) available).`
    };
  }

  return {
    licensed: true,
    shopName: license.shopName,
    maxPCs: license.maxPCs,
    activatedMachines: license.activatedMachines.length
  };
}

// ─── EXPORTS ─────────────────────────────────────────────────
module.exports = {
  generateKey,
  validateKey,
  activateLicense,
  checkLicense,
  getMachineId,
  loadLicense,
  setDataDir
};
