import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Premium SaaS Landing',
  description: 'An ultra-premium, modern SaaS landing page with Awwwards-worthy design.',
  openGraph: {
    type: 'website',
    url: 'https://yoursite.com',
    title: 'Premium SaaS Landing',
    description: 'An ultra-premium, modern SaaS landing page with Awwwards-worthy design.',
  },
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}