const { app, BrowserWindow } = require('electron');
const path = require('path');

// Set the writable data directory for server.js and license.js
// BEFORE requiring server.js so it picks up the env var immediately.
// This ensures data is stored in AppData, not the read-only asar archive.
process.env.FAYDA_USER_DATA = app.getPath('userData');

// Start the local backend server
require('./server.js');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    title: 'Fayda Management System',
    icon: path.join(__dirname, 'logo.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    show: false // Wait until ready to show
  });

  // Remove the default Electron menu bar
  mainWindow.setMenuBarVisibility(false);

  // Load the local server
  mainWindow.loadURL('http://localhost:3000');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  // Quit when all windows are closed
  if (process.platform !== 'darwin') app.quit();
});
