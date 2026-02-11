import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'DoosteWeb Blog',
  description: 'Simple Next.js blog starter with dashboard and moderation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <header>
          <nav>
            <Link href="/">خانه وبلاگ</Link> | <Link href="/dashboard">پیشخوان</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
