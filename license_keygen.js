#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════
   LICENSE_KEYGEN.JS — Product Key Generator (Developer Tool)
   Fayda Management / Print OS
   
   USAGE:
     node license_keygen.js "Shop Name" <maxPCs>
   
   EXAMPLE:
     node license_keygen.js "Fayda Printing" 3
   
   This script is for the SOFTWARE DEVELOPER only.
   Never distribute this file to customers.
   ═══════════════════════════════════════════════════════════ */

'use strict';

const { generateKey } = require('./license.js');

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('\nUsage: node license_keygen.js "Shop Name" <maxPCs>\n');
  console.error('  Example: node license_keygen.js "Fayda Printing" 3\n');
  process.exit(1);
}

const shopName = args[0];
const maxPCs = parseInt(args[1], 10);

if (isNaN(maxPCs) || maxPCs < 1 || maxPCs > 255) {
  console.error('\nError: maxPCs must be a number between 1 and 255.\n');
  process.exit(1);
}

const key = generateKey(shopName, maxPCs);

console.log('\n╔══════════════════════════════════════════════╗');
console.log('║         FAYDA MANAGEMENT — LICENSE KEY       ║');
console.log('╠══════════════════════════════════════════════╣');
console.log(`║  Shop Name : ${shopName.padEnd(32)} ║`);
console.log(`║  Max PCs   : ${String(maxPCs).padEnd(32)} ║`);
console.log(`║  Key       : ${key.padEnd(32)} ║`);
console.log('╚══════════════════════════════════════════════╝\n');
console.log('Instructions for customer:');
console.log('  1. Open Fayda Management.');
console.log('  2. Enter the exact Shop Name above.');
console.log('  3. Enter the Key above.');
console.log('  4. Click "Activate".\n');
