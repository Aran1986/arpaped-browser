'use client';

import { useStore } from '@/core/state/store';
import styles from './TabBar.module.css';

export default function TabBar() {
  const { tabs, activeTabId, setActiveTab, removeTab } = useStore();

  const handleNewTab = async () => {
    if (window.electron) {
      const id = await window.electron.createTab('https://google.com');
      if (id) {
        useStore.getState().addTab({
          id,
          title: 'تب جدید',
          icon: '🌐',
          url: 'https://google.com'
        });
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.tabs}>
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`${styles.tab} ${activeTabId === tab.id ? styles.active : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              if (window.electron) window.electron.switchTab(tab.id);
            }}
          >
            <span className={styles.icon}>{tab.icon}</span>
            <span className={styles.title}>{tab.title}</span>
            <button
              className={styles.closeBtn}
              onClick={(e) => {
                e.stopPropagation();
                removeTab(tab.id);
                if (window.electron) window.electron.closeTab(tab.id);
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      
      <button className={styles.newTabBtn} onClick={handleNewTab}>
        +
      </button>
    </div>
  );
}
