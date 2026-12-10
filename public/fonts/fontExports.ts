import localFont from 'next/font/local';

export const Geist = localFont({
  src: './GeistVF.woff2',
  variable: '--font-geist',
  weight: '100 900'
});

export const GeistMono = localFont({
  src: './GeistMonoVF.woff2',
  variable: '--font-geist-mono',
  weight: '100 900'
});
