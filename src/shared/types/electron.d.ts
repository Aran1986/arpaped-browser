export interface ElectronAPI {
  navigate: (url: string) => Promise<void>;
  goBack: () => void;
  goForward: () => void;
  reload: () => void;
  createTab: (url: string) => Promise<string>;
  closeTab: (id: string) => void;
  switchTab: (id: string) => void;
  onUrlChange: (callback: (url: string) => void) => void;
}

declare global {
  interface Window {
    electron?: ElectronAPI;
  }
}

export {};
