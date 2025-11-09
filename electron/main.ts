import { app, BrowserWindow, BrowserView, ipcMain } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null = null;
const tabs = new Map<string, BrowserView>();
let activeTabId: string | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true
    },
    frame: false,
    titleBarStyle: 'hidden'
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../out/index.html'));
  }
}

ipcMain.handle('navigate', async (event, url: string) => {
  if (!activeTabId || !mainWindow) return;
  const view = tabs.get(activeTabId);
  if (view) {
    view.webContents.loadURL(url);
  }
});

ipcMain.handle('create-tab', async (event, url: string) => {
  if (!mainWindow) return null;
  
  const id = `tab-${Date.now()}`;
  const view = new BrowserView({
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  view.webContents.loadURL(url);
  tabs.set(id, view);
  setActiveTab(id);
  
  return id;
});

ipcMain.on('close-tab', (event, id: string) => {
  const view = tabs.get(id);
  if (view && mainWindow) {
    mainWindow.removeBrowserView(view);
    tabs.delete(id);
    
    if (activeTabId === id) {
      const nextTab = Array.from(tabs.keys())[0];
      if (nextTab) setActiveTab(nextTab);
    }
  }
});

ipcMain.on('switch-tab', (event, id: string) => {
  setActiveTab(id);
});

ipcMain.on('go-back', () => {
  if (activeTabId) {
    const view = tabs.get(activeTabId);
    if (view) view.webContents.goBack();
  }
});

ipcMain.on('go-forward', () => {
  if (activeTabId) {
    const view = tabs.get(activeTabId);
    if (view) view.webContents.goForward();
  }
});

ipcMain.on('reload', () => {
  if (activeTabId) {
    const view = tabs.get(activeTabId);
    if (view) view.webContents.reload();
  }
});

function setActiveTab(id: string) {
  if (!mainWindow) return;
  
  const view = tabs.get(id);
  if (!view) return;

  if (activeTabId) {
    const currentView = tabs.get(activeTabId);
    if (currentView) mainWindow.removeBrowserView(currentView);
  }

  mainWindow.addBrowserView(view);
  const bounds = mainWindow.getBounds();
  view.setBounds({
    x: 280,
    y: 140,
    width: bounds.width - 560,
    height: bounds.height - 220
  });

  activeTabId = id;
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
