import Link from 'next/link';
import { FaDownload } from 'react-icons/fa';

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
    <div aria-hidden='true' className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-24'>
      {BLUR_LAYERS.map((layer) => (
        <div
          key={layer.blur}
          className='absolute inset-0'
          style={{ backdropFilter: `blur(${layer.blur}px)`, WebkitMaskImage: layer.mask, maskImage: layer.mask }}
        />
      ))}
      <div className='from-background/90 via-background/50 absolute inset-0 bg-linear-to-b to-transparent' />
    </div>
  );
}

type Props = {
  search?: React.ReactNode;
  className?: string;
};

export function SiteHeader({ search, className }: Props) {
  return (
    <header className={cn('sticky top-0 z-40 h-16', className)}>
      <ProgressiveBlur />
      <div className='mx-auto flex h-full max-w-[1320px] items-center gap-7 px-[clamp(20px,4cqw,48px)] min-[1000px]:px-12'>
        <Link href='/' aria-label='Kensa home'>
          <KensaLogo />
        </Link>
        <SiteNavLinks links={LINKS} />
        <div className='ml-auto flex items-center gap-3'>
          {search}
          <Link
            href='/download'
            className='flex h-9 items-center gap-3 rounded-[10px] border border-transparent [background:linear-gradient(180deg,#1C1B1E,#121113)_padding-box,linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)_border-box] px-3.5 text-[13.5px] font-semibold text-white shadow-[0_0_20px_-4px_rgb(255_94_105/0.28)] max-[640px]:hidden'
          >
            <span className='flex size-[22px] items-center justify-center rounded-[7px] bg-[linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)]'>
              <FaDownload className='size-2.5' aria-hidden='true' />
            </span>
            Download
          </Link>
          <MobileMenu links={LINKS} secondaryLinks={MENU_SECONDARY_LINKS} />
        </div>
      </div>
    </header>
  );
}
