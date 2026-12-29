import Link from 'next/link';

import { legalUpdated } from '@/constants';
import { cn } from '@/lib/utils';

import { PageContainer } from './page-container';
import { PageShell } from './page-shell';
import { TocNav } from './toc-nav';

type Props = {
  title: string;
  current: 'privacy' | 'terms';
  sections: readonly { id: string; title: string; body: React.ReactNode }[];
  children: React.ReactNode;
};

const LEGAL_LINKS = [
  { key: 'privacy', label: 'Privacy policy', href: '/privacy' },
  { key: 'terms', label: 'Terms of use', href: '/terms' }
] as const;

export function LegalLayout({ title, current, sections, children }: Props) {
  return (
    <PageShell>
      <PageContainer>
        <div className='flex max-w-[760px] flex-col gap-4 pt-[clamp(56px,7cqw,96px)] pb-[clamp(32px,4cqw,48px)]'>
          <h1 className='text-[clamp(36px,4.6cqw,60px)] leading-[1.04] font-semibold tracking-[-0.045em]'>
            <span className='metal-text inline-block'>{title}</span>
          </h1>
          <p className='text-subtle flex flex-wrap items-center gap-x-4 gap-y-1 text-[14.5px]'>
            <span>
              Last updated <span className='text-code'>{legalUpdated}</span>
            </span>
            <span>Applies to Kensa and this website</span>
          </p>
        </div>
      </PageContainer>
      <PageContainer>
        <div className='flex items-start gap-[clamp(32px,5cqw,72px)] pb-[clamp(80px,10cqw,120px)]'>
          <nav aria-label='Sections' className='sticky top-24 hidden w-[220px] flex-none flex-col gap-0.5 @4xl:flex'>
            <span className='text-subtle px-2.5 pb-2.5 text-[13px] font-medium'>Contents</span>
            <TocNav items={sections.map(({ id, title: sectionTitle }) => ({ id, title: sectionTitle }))} />
            <div className='mt-5.5 flex flex-col gap-2.5 px-2.5 pt-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]'>
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className={cn(
                    'text-[13.5px]',
                    current === link.key ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
          <div className='min-w-0 max-w-[760px] flex-1'>
            <div className='cut px-6.5 py-6'>
              <div className='text-subtle mb-4 font-mono text-[12.5px]'>@@ the short version @@</div>
              {children}
            </div>
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} className='scroll-mt-14 pt-10'>
                <h2 className='mb-3.5 flex items-baseline gap-3.5 text-[22px] leading-tight font-semibold tracking-[-0.015em]'>
                  <span className='text-subtle font-mono text-sm font-normal'>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {section.title}
                </h2>
                <div className='flex flex-col gap-3.5 text-base leading-[1.75] text-code'>{section.body}</div>
              </section>
            ))}
          </div>
        </div>
      </PageContainer>
    </PageShell>
  );
}
