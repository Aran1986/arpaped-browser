import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ARPAPED Browser',
  description: 'Web3 Super App Browser',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
