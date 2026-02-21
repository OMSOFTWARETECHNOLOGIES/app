import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://technova-digital-solutions.vercel.app'),
  title: {
    default: 'TechNova Digital Solutions | Transforming Ideas into Digital Success',
    template: '%s | TechNova Digital Solutions'
  },
  description:
    'TechNova Digital Solutions delivers digital marketing, brand identity, and custom software development for startups, SMEs, and enterprises.',
  keywords: ['Digital Marketing', 'Brand Identity', 'Software Development', 'Next.js Agency'],
  openGraph: {
    title: 'TechNova Digital Solutions',
    description: 'Transforming Ideas into Digital Success',
    url: 'https://technova-digital-solutions.vercel.app',
    siteName: 'TechNova Digital Solutions',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
