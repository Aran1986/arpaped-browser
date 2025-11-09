'use client';

import styles from './Header.module.css';
import { useAuth } from '@/shared/hooks/useAuth';
import AddressBar from '@/browser/AddressBar/AddressBar';

export default function Header() {
  const { user, logout } = useAuth();
  
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.logo}>ARPAPED</h1>
      </div>
      
      <div className={styles.center}>
        <AddressBar />
      </div>
      
      <div className={styles.right}>
        {user ? (
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user.name}</span>
            <button onClick={logout} className={styles.logoutBtn}>
              خروج
            </button>
          </div>
        ) : (
          <button className={styles.loginBtn}>
            ورود / ثبت‌نام
          </button>
        )}
      </div>
    </header>
  );
}
