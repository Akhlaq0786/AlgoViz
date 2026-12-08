import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './styles/globals.css';
import ClientWrapper from './ClientWrapper';
import Navbar from '@/components/ui/navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'AlgoViz', template: '%s | AlgoViz' },
  description: 'Learn how sorting algorithms work by watching them run step by step.',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}