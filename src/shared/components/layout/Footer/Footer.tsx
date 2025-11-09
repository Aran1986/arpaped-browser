'use client';

import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <button className={styles.btn} title="پیام‌رسانی">
          💬
        </button>
      </div>
      
      <div className={styles.center}>
        <input 
          type="text" 
          placeholder="پیام خود را بنویسید..."
          className={styles.input}
        />
        <button className={styles.sendBtn}>
          ➤
        </button>
      </div>
      
      <div className={styles.right}>
        <button className={styles.btn} title="امکانات">
          🔹
        </button>
      </div>
    </footer>
  );
}
