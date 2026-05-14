import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'BITE — Make food feel less like admin',
    template: '%s | BITE',
  },
  description:
    'AI-powered nutrition tracking, instant barcode scanning, personalised meal planning, and Mr. Bite — your smart nutrition assistant.',
  keywords: ['nutrition app', 'meal planning', 'calorie tracker', 'AI nutrition', 'barcode scanner', 'diet app'],
  openGraph: {
    title: 'BITE — Make food feel less like admin',
    description: 'AI-powered nutrition tracking and meal planning.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
