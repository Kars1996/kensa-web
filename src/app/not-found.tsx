import Link from 'next/link';
import { FaArrowRight, FaBookOpen } from 'react-icons/fa';

import { AsciiField } from '@/components/global/ascii-field';
import { DiffHeading, Highlight, HunkChip } from '@/components/global/diff-heading';
import { SiteFooter } from '@/components/global/site-footer';
import { SiteHeader } from '@/components/global/site-header';
import { constructMetadata } from '@/lib/custom/meta';

export const metadata = constructMetadata({ title: 'Page not found', noIndex: true });

export default function NotFound() {
  return (
    <div className='@container min-h-screen'>
      <section className='relative isolate overflow-hidden'>
        <div
          aria-hidden='true'
          className='absolute inset-0 -z-10 [mask-image:linear-gradient(90deg,rgb(0_0_0/0.1)_8%,rgb(0_0_0/0.3)_48%,#000_86%)]'
        >
          <AsciiField />
          <div className='from-background absolute inset-x-0 bottom-0 h-40 bg-linear-to-t to-transparent' />
        </div>
        <SiteHeader />
        <div className='mx-auto max-w-[1200px] px-5 pt-20 pb-32 md:px-12 md:pt-32 md:pb-40'>
          <p className='text-subtle mb-6 font-mono text-sm'>404</p>
          <HunkChip range='@@ −1 +0 @@' label='this-page.md' />
          <DiffHeading
            as='h1'
            removed='This page.'
            added={
              <>
                <Highlight>Not found.</Highlight>
              </>
            }
            className='mt-6 text-[clamp(40px,6vw,72px)] leading-[1.08]'
          />
          <p className='text-muted-foreground mt-8 max-w-md text-lg leading-relaxed'>
            The link is broken or the page has moved. Go back to the start, or read the docs.
          </p>
          <div className='mt-10 flex flex-wrap gap-3 text-sm font-medium'>
            <Link
              href='/'
              className='inline-flex items-center gap-2 rounded-xl bg-linear-to-b from-white to-[#E4E3DE] px-5 py-3 text-[#141413] shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(255_255_255/0.22)]'
            >
              Back to Kensa <FaArrowRight className='size-3' />
            </Link>
            <Link href='/docs' className='bg-card inline-flex items-center gap-2 rounded-xl px-5 py-3 ring-1 ring-white/12'>
              <FaBookOpen className='size-3.5' /> Read the docs
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
