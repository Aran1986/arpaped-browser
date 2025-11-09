'use client';

import { useState } from 'react';
import styles from './AddressBar.module.css';

export default function AddressBar() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigate = async () => {
    if (!url) return;
    setIsLoading(true);
    
    let finalUrl = url.trim();
    if (!finalUrl.startsWith('http')) {
      finalUrl = 'https://' + finalUrl;
    }
    
    if (window.electron) {
      await window.electron.navigate(finalUrl);
    }
    
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleNavigate();
  };

  return (
    <div className={styles.container}>
      <button className={styles.btn} onClick={() => window.electron?.goBack()}>
        ←
      </button>
      <button className={styles.btn} onClick={() => window.electron?.goForward()}>
        →
      </button>
      <button className={styles.btn} onClick={() => window.electron?.reload()}>
        ⟳
      </button>
      
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="جستجو یا آدرس وب..."
        className={styles.input}
      />
      
      {isLoading && <span className={styles.loader}>⟳</span>}
      
      <button className={styles.goBtn} onClick={handleNavigate}>
        Go
      </button>
    </div>
  );
}
