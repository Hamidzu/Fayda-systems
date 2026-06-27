/* ═══════════════════════════════════════════════════════════
   PACKAGE.JS — Programmatic Build with Folder Ignoring
   Fayda Management / Print OS
   ═══════════════════════════════════════════════════════════ */

const packager = require('electron-packager');

process.on('unhandledRejection', (reason, promise) => {
  console.error('DIAGNOSTIC: Unhandled Rejection at:', promise);
  console.error('Reason:', reason);
});

process.on('uncaughtException', (err, origin) => {
  console.error('DIAGNOSTIC: Uncaught Exception:', err);
  console.error('Origin:', origin);
});

process.on('exit', (code) => {
  console.log(`DIAGNOSTIC: Process exit event called with code: ${code}`);
});

async function bundle() {
  console.log('Starting build process with ignores...');
  try {
    const appPaths = await packager({
      dir: '.',
      name: 'FaydaManagement',
      platform: 'win32',
      arch: 'x64',
      out: 'dist',
      overwrite: true,
      asar: false,
      // Ignore node_modules, dist, package.js, and test_get.js
      ignore: [
        /node_modules/,
        /dist/,
        /package\.js/,
        /test_get\.js/,
        /\.git/
      ]
    });
    console.log('SUCCESS: Application packaged successfully!');
    console.log('Output directory:', appPaths);
  } catch (err) {
    console.error('ERROR: Build failed!');
    console.error(err);
  }
}

bundle();
