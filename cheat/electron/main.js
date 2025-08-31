const { app, BrowserWindow, globalShortcut, ipcMain, screen } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

let mainWindow;
let isOverlayVisible = true;

function createWindow() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;
  
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    x: width - 850,
    y: 50,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    },
    // Anti-screen recording options
    opacity: 0.95,
    hasShadow: false,
    show: false
  });

  // Load the React app
  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
  }

  // Show window after load
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Prevent window from being closed
  mainWindow.on('close', (event) => {
    if (!app.isQuiting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  // Handle window dragging
  let isDragging = false;
  let dragStartX, dragStartY;

  ipcMain.on('start-drag', (event, { x, y }) => {
    isDragging = true;
    dragStartX = x;
    dragStartY = y;
  });

  ipcMain.on('drag', (event, { x, y }) => {
    if (isDragging) {
      const [currentX, currentY] = mainWindow.getPosition();
      const newX = currentX + (x - dragStartX);
      const newY = currentY + (y - dragStartY);
      mainWindow.setPosition(newX, newY);
    }
  });

  ipcMain.on('stop-drag', () => {
    isDragging = false;
  });

  // Handle minimize to tray
  ipcMain.on('minimize', () => {
    mainWindow.hide();
  });

  // Handle toggle overlay
  ipcMain.on('toggle-overlay', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
      isOverlayVisible = false;
    } else {
      mainWindow.show();
      isOverlayVisible = true;
    }
  });
}

function registerShortcuts() {
  // Register Ctrl+Space to toggle overlay
  globalShortcut.register('CommandOrControl+Space', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
        isOverlayVisible = false;
      } else {
        mainWindow.show();
        isOverlayVisible = true;
      }
    }
  });

  // Register Ctrl+Shift+Q to quit
  globalShortcut.register('CommandOrControl+Shift+Q', () => {
    app.isQuiting = true;
    app.quit();
  });
}

app.whenReady().then(() => {
  createWindow();
  registerShortcuts();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

// Handle app quit
app.on('before-quit', () => {
  app.isQuiting = true;
});
