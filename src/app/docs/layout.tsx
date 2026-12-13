import './docs.css';

import { DocsLayout } from 'fumadocs-ui/layouts/docs';

import { DocsMobileBar } from '@/components/global/docs-mobile-bar';
import { DocsSearchButton } from '@/components/global/docs-search-button';
import { MobileMenu } from '@/components/global/mobile-menu';
import { SiteFooter } from '@/components/global/site-footer';
import { LINKS, MENU_SECONDARY_LINKS, SiteHeader } from '@/components/global/site-header';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader search={<DocsSearchButton />} className='max-md:hidden' />
      <DocsLayout
        tree={source.getPageTree()}
        nav={{
          component: <DocsMobileBar menu={<MobileMenu links={LINKS} secondaryLinks={MENU_SECONDARY_LINKS} />} />
        }}
        themeSwitch={{ enabled: false }}
        sidebar={{ collapsible: false }}
      >
        {children}
      </DocsLayout>
      <SiteFooter />
    </>
  );
}
