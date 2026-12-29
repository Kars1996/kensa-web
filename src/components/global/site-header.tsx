import Link from 'next/link';

import { KensaButton } from '@/components/global/kensa-button';
import { KensaLogo } from '@/components/global/kensa-logo';
import { MobileMenu } from '@/components/global/mobile-menu';
import { SiteNavLinks } from '@/components/global/site-nav-links';
import { cn } from '@/lib/utils';

export const LINKS = [
  { label: 'Product', href: '/' },
  { label: 'Docs', href: '/docs' },
  { label: 'Changelog', href: '/changelog' },
  { label: 'Download', href: '/download' }
] as const;

export const MENU_SECONDARY_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' }
] as const;

const BLUR_LAYERS = [
  { blur: 12, mask: 'linear-gradient(to bottom, #000 0%, #000 35%, transparent 55%)' },
  { blur: 6, mask: 'linear-gradient(to bottom, transparent 15%, #000 35%, #000 50%, transparent 75%)' },
  { blur: 3, mask: 'linear-gradient(to bottom, transparent 35%, #000 55%, #000 65%, transparent 90%)' },
  { blur: 1, mask: 'linear-gradient(to bottom, transparent 55%, #000 75%, transparent 100%)' }
] as const;

function ProgressiveBlur() {
  return (
    <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-26'>
      {BLUR_LAYERS.map((layer) => (
        <div
          key={layer.blur}
          className='fade-in-on-scroll absolute inset-0'
          style={{ backdropFilter: `blur(${layer.blur}px)`, WebkitMaskImage: layer.mask, maskImage: layer.mask }}
        />
      ))}
      <div className='fade-in-on-scroll from-background/90 via-background/50 absolute inset-0 bg-linear-to-b to-transparent' />
    </div>
  );
}

type Props = {
  search?: React.ReactNode;
  /** This leaves room for the line numbers of the landing page. */
  hasGutter?: boolean;
  className?: string;
};

export function SiteHeader({ search, hasGutter = false, className }: Props) {
  return (
    <header className={cn('sticky top-0 z-40 h-18', className)}>
      <ProgressiveBlur />
      <div
        className={cn(
          'flex h-full items-center gap-7 px-6',
          hasGutter ? 'min-[900px]:pr-10 min-[900px]:pl-24' : 'mx-auto max-w-[1320px] min-[1000px]:px-12'
        )}
      >
        <Link href='/' aria-label='Kensa home'>
          <KensaLogo />
        </Link>
        <SiteNavLinks links={LINKS} />
        <div className='ml-auto flex items-center gap-3'>
          {search}
          <KensaButton href='/download' variant='primary' size='sm'>
            Download
          </KensaButton>
          <MobileMenu links={LINKS} secondaryLinks={MENU_SECONDARY_LINKS} />
        </div>
      </div>
    </header>
  );
}
