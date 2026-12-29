import { LineGutter } from '@/components/global/line-gutter';
import { SiteFooter } from '@/components/global/site-footer';
import { SiteHeader } from '@/components/global/site-header';

import { DownloadSection } from './_components/download-section';
import { FlagsSection } from './_components/flags-section';
import { GitlabSection } from './_components/gitlab-section';
import { Hero } from './_components/hero';
import { LocalSection } from './_components/local-section';
import { MoreSection } from './_components/more-section';
import { NoiseSection } from './_components/noise-section';
import { PrivacySection } from './_components/privacy-section';

export default function LandingPage() {
  return (
    <div className='@container relative text-[17px] leading-[1.6]'>
      <SiteHeader hasGutter className='-mb-18' />
      <LineGutter />
      <main>
        <Hero />
        <div className='min-[900px]:pl-14'>
          <NoiseSection />
          <FlagsSection />
          <GitlabSection />
          <LocalSection />
          <PrivacySection />
          <MoreSection />
          <DownloadSection />
        </div>
      </main>
      <SiteFooter hasGutter />
    </div>
  );
}
