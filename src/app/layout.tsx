import './globals.css';

import type { Viewport } from 'next';

import { website } from '@/constants';
import { constructMetadata } from '@/lib/custom/meta';
import { RootProvider } from '@/lib/custom/providers';

import { Geist, GeistMono } from '../../public/fonts/fontExports';

export const metadata = constructMetadata();

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${Geist.variable} ${GeistMono.variable} dark`}>
      <RootProvider>{children}</RootProvider>
    </html>
  );
}
