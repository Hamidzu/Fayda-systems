const { downloadArtifact } = require('@electron/get');

async function test() {
  console.log('Starting download test...');
  try {
    const zipPath = await downloadArtifact({
      version: '42.4.0',
      platform: 'win32',
      arch: 'x64',
      artifactName: 'electron',
      force: true
    });
    console.log('SUCCESS: Downloaded to:', zipPath);
  } catch (err) {
    console.error('ERROR: Download failed!');
    console.error(err);
  }
}

test();
