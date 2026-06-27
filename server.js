const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const license = require('./license.js');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Serve static files from the same directory so users don't need a separate web server
app.use(express.static(__dirname));

// ─── DATA DIRECTORY ──────────────────────────────────────────
// When running inside an installed Electron app, __dirname points
// inside a read-only .asar archive. All writable data must go in
// a separate directory. In dev mode (no Electron), use __dirname.
let DATA_DIR = __dirname;

if (process.env.FAYDA_USER_DATA) {
  // Electron's main.js passes the writable userData path via env
  DATA_DIR = process.env.FAYDA_USER_DATA;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  console.log('[Data] Using userData directory:', DATA_DIR);
} else {
  console.log('[Data] Using app directory (dev mode):', DATA_DIR);
}

// Tell the license module where to store license.json
license.setDataDir(DATA_DIR);

const DB_PATH = path.join(DATA_DIR, 'fayda_data.json');
let dbStore = {};

// On first Electron launch, copy seed data from the app bundle if no
// database exists in userData yet. This covers fresh installs.
if (DATA_DIR !== __dirname && !fs.existsSync(DB_PATH)) {
  const bundledDB = path.join(__dirname, 'fayda_data.json');
  if (fs.existsSync(bundledDB)) {
    try {
      fs.copyFileSync(bundledDB, DB_PATH);
      console.log('[Data] Copied bundled database to userData');
    } catch (err) {
      console.error('[Data] Failed to copy bundled database:', err);
    }
  }
}

// Load existing database
if (fs.existsSync(DB_PATH)) {
  try {
    const rawData = fs.readFileSync(DB_PATH, 'utf8');
    dbStore = JSON.parse(rawData);
    console.log('Loaded database from', DB_PATH);
  } catch (err) {
    console.error('Error reading database file:', err);
  }
} else {
  console.log('Created new database at', DB_PATH);
  fs.writeFileSync(DB_PATH, JSON.stringify(dbStore));
}

// Helper to save DB safely
function saveDB() {
  // Save to a temporary file first, then rename to avoid corruption
  const tempPath = DB_PATH + '.tmp';
  try {
    fs.writeFileSync(tempPath, JSON.stringify(dbStore, null, 2));
    fs.renameSync(tempPath, DB_PATH);
  } catch (err) {
    console.error('Failed to save database:', err);
  }
}

// Serve shared upload directory statically
const UPLOAD_DIR = path.join(DATA_DIR, 'shared_files');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}
app.use('/shared_files', express.static(UPLOAD_DIR));

// Handle file uploads
app.post('/api/upload', (req, res) => {
  const { name, base64Content } = req.body;
  if (!name || !base64Content) {
    return res.status(400).json({ error: 'Missing file name or content' });
  }
  try {
    const safeName = path.basename(name);
    const safeFilePath = path.join(UPLOAD_DIR, safeName);
    const buffer = Buffer.from(base64Content, 'base64');
    fs.writeFileSync(safeFilePath, buffer);
    console.log(`Saved uploaded file: ${safeName}`);
    res.json({ success: true, path: `shared_files/${safeName}` });
  } catch (err) {
    console.error('File upload failed:', err);
    res.status(500).json({ error: 'Failed to write file' });
  }
});

// POST login for secure authentication
app.post('/api/login', (req, res) => {
  const { username, passwordHash } = req.body;
  const users = dbStore.users || [];
  const user = users.find(u => u.username === username);

  // Backward compat: if plain text password matches, allow it (will be hashed by frontend)
  if (!user || (user.password !== passwordHash && user.password !== req.body.plainPassword)) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }
  
  res.json({ success: true, user });
});

// ─── LICENSE GUARD MIDDLEWARE ──────────────────────────────────
// Protect all /api/state, /api/sync, /api/sync-action, /api/upload
// routes — they require a valid license.
app.use(['/api/state', '/api/sync', '/api/sync-action', '/api/upload'], (req, res, next) => {
  const status = license.checkLicense();
  if (!status.licensed) {
    return res.status(402).json({ error: 'NOT_LICENSED', message: status.message });
  }
  next();
});

// GET all collections with Role-Based Access Control (RBAC)
app.get('/api/state', (req, res) => {
  const role = req.query.role || 'guest';
  const username = req.query.username || '';
  
  // Clone the dbStore to avoid modifying the original
  let filteredDB = JSON.parse(JSON.stringify(dbStore));
  
  if (role !== 'admin') {
    // 1. Remove users list (so employees can't see other users' hashes or roles)
    // Only leave their own user object so offline sync doesn't delete them
    if (filteredDB.users) {
      filteredDB.users = filteredDB.users.filter(u => u.username === username);
    }
    
    // 2. Hide sensitive financial settings (like bank accounts)
    if (filteredDB.settings) {
      delete filteredDB.settings.bankAccounts;
      delete filteredDB.settings.taxRate;
    }
  }
  
  res.json(filteredDB);
});

// POST to sync a single collection (Legacy - kept for compatibility)
app.post('/api/sync', (req, res) => {
  const { key, data } = req.body;
  if (!key) return res.status(400).json({ error: 'Missing key' });

  dbStore[key] = data;
  saveDB();
  res.json({ success: true, timestamp: Date.now() });
});

// POST to sync a granular action (New offline queue approach)
app.post('/api/sync-action', (req, res) => {
  const { collection, action, item, id } = req.body;
  if (!collection || !action) return res.status(400).json({ error: 'Invalid payload' });

  if (!dbStore[collection]) {
    // If it's settings, it's an object. Otherwise assume array.
    dbStore[collection] = collection === 'settings' ? {} : [];
  }

  if (action === 'save') {
    if (Array.isArray(dbStore[collection])) {
      const idx = dbStore[collection].findIndex(x => x.id === item.id);
      if (idx >= 0) dbStore[collection][idx] = item;
      else dbStore[collection].push(item);
    } else {
      dbStore[collection] = item;
    }
  } else if (action === 'delete') {
    if (Array.isArray(dbStore[collection])) {
      dbStore[collection] = dbStore[collection].filter(x => x.id !== id);
    }
  }

  saveDB();
  res.json({ success: true, timestamp: Date.now() });
});

// ─── LICENSE API ──────────────────────────────────────────────

// GET /api/license/check — check if the current machine is licensed
app.get('/api/license/check', (req, res) => {
  const status = license.checkLicense();
  res.json(status);
});

// POST /api/license/activate — activate a product key on this machine
app.post('/api/license/activate', (req, res) => {
  const { key, shopName } = req.body;
  if (!key || !shopName) {
    return res.status(400).json({ success: false, message: 'Key and shop name are required.' });
  }
  const result = license.activateLicense(key, shopName);
  if (result.success) {
    res.json(result);
  } else {
    res.status(400).json(result);
  }
});

// POST /api/license/generate — developer-only key generation endpoint
// Protected by FAYDA_DEV_SECRET environment variable. If not set, endpoint
// uses a random secret that changes on each restart (effectively disabled).
const DEV_SECRET = process.env.FAYDA_DEV_SECRET || require('crypto').randomBytes(32).toString('hex');
app.post('/api/license/generate', (req, res) => {
  const devSecret = req.headers['x-dev-secret'];
  if (!devSecret || devSecret !== DEV_SECRET) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  const { shopName, maxPCs } = req.body;
  if (!shopName || !maxPCs) {
    return res.status(400).json({ error: 'shopName and maxPCs are required.' });
  }
  const key = license.generateKey(shopName, parseInt(maxPCs, 10));
  res.json({ key, shopName, maxPCs });
});

// GET /api/license/machine-id — returns the machine fingerprint
app.get('/api/license/machine-id', (req, res) => {
  res.json({ machineId: license.getMachineId() });
});


const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n=========================================`);
  console.log(` FAYDA MANAGEMENT SERVER RUNNING`);
  console.log(`=========================================`);
  console.log(`\nLocal Access: http://localhost:${PORT}`);
  
  // Get local IP address for network access
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`Network Access: http://${net.address}:${PORT}`);
      }
    }
  }
  console.log(`\nPress Ctrl+C to stop the server.`);
});

// Daily Auto-Backup
const backupDir = path.join(DATA_DIR, 'backups');
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

function performBackup() {
  const dateStr = new Date().toISOString().slice(0, 10);
  const backupFile = path.join(backupDir, `fayda_data_${dateStr}.json`);
  if (!fs.existsSync(backupFile) && fs.existsSync(DB_PATH)) {
    fs.copyFileSync(DB_PATH, backupFile);
    console.log(`[Backup] Successfully backed up database to ${backupFile}`);
  }
}

// Check every hour if we need to backup (e.g., if date changed)
setInterval(performBackup, 60 * 60 * 1000);
// Also perform one immediately on startup if not done today
performBackup();
