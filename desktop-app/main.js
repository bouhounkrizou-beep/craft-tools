// CRAFT TOOLS — worker evaluation desktop app (Electron shell around the HTML app).
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

app.setAppUserModelId('com.crafttools.evaluation');

function createWindow() {
  const win = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 380,
    minHeight: 500,
    title: 'CRAFT TOOLS — تقييم العمال والمنح',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: '#F7F7F7',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // Open external https links in the default browser; never navigate the app window away.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file:')) {
      e.preventDefault();
      if (url.startsWith('https://')) shell.openExternal(url);
    }
  });
}

Menu.setApplicationMenu(null);

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
  });
  app.whenReady().then(createWindow);
}

app.on('window-all-closed', () => app.quit());
