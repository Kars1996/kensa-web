import { FaBookOpen } from 'react-icons/fa';

import { DiffHeading } from '@/components/global/diff-heading';
import { EngravedField } from '@/components/global/engraved-field';
import { KensaButton } from '@/components/global/kensa-button';
import { SiteFooter } from '@/components/global/site-footer';
import { SiteHeader } from '@/components/global/site-header';
import { constructMetadata } from '@/lib/custom/meta';

export const metadata = constructMetadata({ title: 'Page not found', noIndex: true });

export default function NotFound() {
  return (
    <div className='@container min-h-screen'>
      <section className='relative isolate overflow-hidden'>
        <EngravedField className='absolute inset-y-0 right-0 -z-10 h-full w-full opacity-45 min-[760px]:w-1/2 min-[760px]:opacity-100' />
        <SiteHeader />
        <div className='mx-auto max-w-[1200px] px-5 pt-20 pb-32 min-[1000px]:px-12 md:pt-32 md:pb-40'>
          <DiffHeading as='h1' removed='This page.' added='Not found.' />
          <p className='text-muted-foreground mt-8 max-w-md text-lg leading-relaxed'>
            The link is broken or the page has moved. Go back to the start, or read the docs.
          </p>
          <div className='mt-10 flex flex-wrap gap-3'>
            <KensaButton href='/' variant='primary' size='md'>
              Back to Kensa
            </KensaButton>
            <KensaButton href='/docs' variant='solid' size='md' icon={<FaBookOpen aria-hidden='true' />}>
              Read the docs
            </KensaButton>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
