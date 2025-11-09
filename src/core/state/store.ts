'use client';

import { create } from 'zustand';

export interface Tab {
  id: string;
  title: string;
  icon: string;
  url?: string;
}

interface GlobalState {
  tabs: Tab[];
  activeTabId: string | null;
  addTab: (tab: Tab) => void;
  removeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  user: any | null;
  setUser: (user: any) => void;
}

export const useStore = create<GlobalState>((set) => ({
  tabs: [],
  activeTabId: null,
  
  addTab: (tab) => set((state) => {
    const exists = state.tabs.find(t => t.id === tab.id);
    if (exists) return { activeTabId: tab.id };
    return {
      tabs: [...state.tabs, tab],
      activeTabId: tab.id
    };
  }),
  
  removeTab: (id) => set((state) => {
    const newTabs = state.tabs.filter(t => t.id !== id);
    const newActiveId = newTabs[0]?.id || null;
    return {
      tabs: newTabs,
      activeTabId: newActiveId
    };
  }),
  
  setActiveTab: (id) => set({ activeTabId: id }),
  
  user: null,
  setUser: (user) => set({ user }),
}));
