import Image from 'next/image';
import Link from 'next/link';

import { KensaLogo } from '@/components/global/kensa-logo';
import { getLatestRelease, isPreview } from '@/lib/releases';
import { cn } from '@/lib/utils';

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

type Props = {
  /** This leaves room for the line numbers of the landing page. */
  hasGutter?: boolean;
};

export async function SiteFooter({ hasGutter = false }: Props) {
  const release = await getLatestRelease();

  return (
    <footer className='bg-[#141516]'>
      <div className={cn(hasGutter && 'min-[900px]:pl-14')}>
        <div className='mx-auto max-w-[1248px] px-6'>
          <div className='grid gap-10 pt-18 text-[15px] min-[900px]:grid-cols-[1fr_1.4fr]'>
            <div>
              <Link href='/' aria-label='Kensa home' className='inline-block'>
                <KensaLogo />
              </Link>
              <p className='text-muted-foreground mt-3.5 max-w-80 leading-relaxed'>
                Code review for GitLab, GitHub and Azure DevOps, on your desktop. Review what matters.
              </p>
            </div>
            <div className='grid grid-cols-2 gap-x-6 gap-y-8 min-[620px]:grid-cols-3'>
              {COLUMNS.map((column) => (
                <div key={column.title} className='grid content-start gap-2.5'>
                  <span className='font-semibold'>{column.title}</span>
                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className='text-muted-foreground hover:text-foreground transition-colors duration-200'
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className='text-subtle flex justify-between gap-6 pt-12 pb-3 text-sm'>
            <span>© {new Date().getFullYear()} Kensa</span>
            <span>
              {release.version}
              {isPreview(release.version) ? ' preview' : null}
            </span>
          </div>
        </div>
      </div>
      <Image src='/brand/footer-wordmark.jpg' alt='' width={2880} height={840} sizes='100vw' className='block h-auto w-full' />
    </footer>
  );
}
