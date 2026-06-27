const yauzl = require('yauzl');

const zipPath = 'C:\\Users\\Admin\\AppData\\Local\\electron\\Cache\\6c702b0616b47d67d240ac49d5af99c5f632d2a5a5980f9b655ec34dce08fa94\\electron-v42.4.0-win32-x64.zip';

console.log('Opening zip with yauzl...');
try {
  yauzl.open(zipPath, { lazyEntries: true }, (err, zipfile) => {
    if (err) {
      console.error('ERROR: yauzl failed to open zip:', err);
      return;
    }
    console.log('SUCCESS: yauzl open, entry count:', zipfile.entryCount);
    
    zipfile.readEntry();
    zipfile.on('entry', (entry) => {
      console.log('Entry:', entry.fileName);
      zipfile.readEntry();
    });
    
    zipfile.on('end', () => {
      console.log('End of entries');
    });
    
    zipfile.on('error', (err) => {
      console.error('ERROR during read:', err);
    });
  });
} catch (e) {
  console.error('CATCH ERROR:', e);
}
