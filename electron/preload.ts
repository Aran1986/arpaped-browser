import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  navigate: (url: string) => ipcRenderer.invoke('navigate', url),
  goBack: () => ipcRenderer.send('go-back'),
  goForward: () => ipcRenderer.send('go-forward'),
  reload: () => ipcRenderer.send('reload'),
  createTab: (url: string) => ipcRenderer.invoke('create-tab', url),
  closeTab: (id: string) => ipcRenderer.send('close-tab', id),
  switchTab: (id: string) => ipcRenderer.send('switch-tab', id),
  onUrlChange: (callback: (url: string) => void) => {
    ipcRenderer.on('url-changed', (_, url) => callback(url));
  }
});
