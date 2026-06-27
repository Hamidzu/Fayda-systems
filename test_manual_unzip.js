const yauzl = require('yauzl');
const fs = require('fs-extra');
const path = require('path');

function unzip(zipPath, targetDir) {
  return new Promise((resolve, reject) => {
    yauzl.open(zipPath, { lazyEntries: true }, (err, zipfile) => {
      if (err) return reject(err);
      
      let count = 0;
      zipfile.readEntry();
      
      zipfile.on('entry', async (entry) => {
        const dest = path.join(targetDir, entry.fileName);
        
        // Check if directory
        if (entry.fileName.endsWith('/')) {
          try {
            await fs.ensureDir(dest);
            count++;
            zipfile.readEntry();
          } catch (e) {
            reject(e);
          }
        } else {
          try {
            await fs.ensureDir(path.dirname(dest));
            zipfile.openReadStream(entry, (err, readStream) => {
              if (err) return reject(err);
              
              const writeStream = fs.createWriteStream(dest);
              readStream.pipe(writeStream);
              
              writeStream.on('close', () => {
                count++;
                if (count % 10 === 0) {
                  console.log(`Extracted ${count}/${zipfile.entryCount} items...`);
                }
                zipfile.readEntry();
              });
              
              writeStream.on('error', (e) => {
                writeStream.destroy();
                reject(e);
              });
              readStream.on('error', reject);
            });
          } catch (e) {
            reject(e);
          }
        }
      });
      
      zipfile.on('end', () => {
        console.log(`SUCCESS: All ${count} files extracted successfully to ${targetDir}`);
        resolve();
      });
      
      zipfile.on('error', reject);
    });
  });
}

const zipPath = 'C:\\Users\\Admin\\AppData\\Local\\electron\\Cache\\6c702b0616b47d67d240ac49d5af99c5f632d2a5a5980f9b655ec34dce08fa94\\electron-v42.4.0-win32-x64.zip';
const targetDir = path.resolve('./test-extract');

console.log('Starting manual extraction...');
fs.remove(targetDir)
  .then(() => unzip(zipPath, targetDir))
  .then(() => console.log('Done!'))
  .catch(err => {
    console.error('Extraction failed!');
    console.error(err);
  });
