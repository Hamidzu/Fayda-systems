const extract = require('extract-zip');
const path = require('path');
const fs = require('fs-extra');

async function run() {
  const zipPath = 'C:\\Users\\Admin\\AppData\\Local\\electron\\Cache\\6c702b0616b47d67d240ac49d5af99c5f632d2a5a5980f9b655ec34dce08fa94\\electron-v42.4.0-win32-x64.zip';
  const targetDir = path.resolve('./test-extract');
  console.log('Target directory:', targetDir);
  console.log('Extracting zip...');
  try {
    await fs.remove(targetDir);
    await extract(zipPath, { dir: targetDir });
    console.log('SUCCESS: Extraction complete!');
  } catch (err) {
    console.error('ERROR: Extraction failed!');
    console.error(err);
  }
}

run();
