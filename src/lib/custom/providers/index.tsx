'use client';

import NextTopLoader from 'nextjs-toploader';
import { RootProvider as DocsRootProvider } from 'fumadocs-ui/provider/next';

import { website } from '@/constants';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function RootProvider({ children, className }: Props) {
  return (
    <body className={className}>
      <DocsRootProvider theme={{ enabled: false }}>{children}</DocsRootProvider>
      <NextTopLoader color={website.accentColor} height={2} showSpinner={false} />
    </body>
  );
}
