'use client';

import Header from '@/shared/components/layout/Header/Header';
import TabBar from '@/browser/TabBar/TabBar';
import LeftSidebar from '@/shared/components/layout/LeftSidebar';
import RightSidebar from '@/shared/components/layout/RightSidebar';
import Footer from '@/shared/components/layout/Footer/Footer';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <TabBar />
      <div className={styles.main}>
        <LeftSidebar />
        <main className={styles.content}>
          <div className={styles.welcome}>
            <h1>خوش آمدید به ARPAPED Browser</h1>
            <p>برای شروع، یک تب جدید ایجاد کنید</p>
          </div>
        </main>
        <RightSidebar />
      </div>
      <Footer />
    </div>
  );
}
