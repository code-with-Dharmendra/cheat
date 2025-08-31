const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Window control
  minimize: () => ipcRenderer.send('minimize'),
  toggleOverlay: () => ipcRenderer.send('toggle-overlay'),
  
  // Dragging
  startDrag: (x, y) => ipcRenderer.send('start-drag', { x, y }),
  drag: (x, y) => ipcRenderer.send('drag', { x, y }),
  stopDrag: () => ipcRenderer.send('stop-drag'),
  
  // App info
  getVersion: () => process.versions.electron,
  getPlatform: () => process.platform
});
