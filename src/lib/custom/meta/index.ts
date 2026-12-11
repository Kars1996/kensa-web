import type { Metadata } from 'next';

import { website } from '@/constants';

type Props = {
  title?: string;
  description?: string;
  noIndex?: boolean;
};

export function constructMetadata({
  title,
  description = website.description,
  noIndex = false
}: Props = {}): Metadata {
  return {
    title: title
      ? { default: title, template: `%s • ${website.name}` }
      : { default: `${website.name} • ${website.tagline}`, template: `%s • ${website.name}` },
    description,
    openGraph: {
      title: title ?? website.name,
      description,
      type: 'website',
      siteName: website.name
    },
    twitter: { card: 'summary_large_image', title: title ?? website.name, description },
    icons: [{ rel: 'icon', url: '/favicon.ico' }],
    metadataBase: new URL(website.url),
    robots: { index: !noIndex, follow: !noIndex }
  };
}
