import Link from 'next/link';

import { FooterWordmark } from '@/components/global/footer-wordmark';
import { getLatestRelease, isPreview } from '@/lib/releases';

import { website } from '@/constants';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', href: '/' },
      { label: 'Download', href: '/download' },
      { label: 'Changelog', href: '/changelog' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Docs', href: '/docs' },
      { label: '.kensa.yml reference', href: '/docs/kensa-yml-reference' },
      { label: 'Opening unsigned builds', href: '/download#unsigned' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' }
    ]
  }
] as const;

export async function SiteFooter() {
  const release = await getLatestRelease();

  return (
    <footer className='@container relative overflow-hidden shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]'>
      <div className='mx-auto max-w-[1200px] px-[clamp(20px,4cqw,48px)] pt-14 pb-10'>
        <div className='flex flex-wrap gap-x-16 gap-y-10'>
          <div className='flex flex-[1_1_260px] flex-col gap-3.5'>
            <Link href='/' aria-label='Kensa home' className='inline-flex items-center gap-2.5'>
              <span className='grid size-7 flex-none place-items-center rounded-[6.3px] bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'>
                <svg
                  viewBox='0 0 16 16'
                  className='size-[17px]'
                  fill='none'
                  stroke='#F2F1EE'
                  strokeWidth='1.9'
                  strokeLinecap='round'
                  aria-hidden='true'
                >
                  <path d='M3 6.25h5M5.5 3.75v5M8 12.25h5' />
                </svg>
              </span>
              <span className='text-[17px] font-semibold tracking-[-0.02em]'>{website.name}</span>
              <span className='text-subtle'>{website.nativeName}</span>
            </Link>
            <p className='text-subtle max-w-[300px] text-sm leading-[1.55]'>
              Code review for GitLab, GitHub and Azure DevOps, on your desktop. Review what matters.
            </p>
          </div>
          <div className='flex flex-wrap gap-x-14 gap-y-8'>
            {COLUMNS.map((column) => (
              <div key={column.title} className='flex min-w-[150px] flex-col gap-3'>
                <span className='text-subtle font-mono text-xs tracking-[.04em] uppercase'>{column.title}</span>
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className='text-muted-foreground hover:text-foreground text-sm transition-colors'
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className='text-subtle mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 pt-5 text-[13px] shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]'>
          <span>© {new Date().getFullYear()} Kensa</span>
          <span className='flex-1' />
          <span className='font-mono'>
            {release.version}
            {isPreview(release.version) ? ' preview' : null}
          </span>
        </div>
      </div>
      <FooterWordmark />
    </footer>
  );
}
