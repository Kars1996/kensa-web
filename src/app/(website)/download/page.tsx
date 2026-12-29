import Image from 'next/image';
import Link from 'next/link';
import { FaApple, FaRss, FaWindows } from 'react-icons/fa';

import { EngravedField } from '@/components/global/engraved-field';
import { KensaButton } from '@/components/global/kensa-button';
import { constructMetadata } from '@/lib/custom/meta';
import { downloadUrl, getLatestRelease, isPreview } from '@/lib/releases';

import { PageContainer } from '../_components/page-container';
import { PageShell } from '../_components/page-shell';
import { SectionIntro } from '../_components/section-intro';
import { FilesTable } from './_components/files-table';
import { PlatformCard } from './_components/platform-card';
import { UnsignedSteps } from './_components/unsigned-steps';
import { MacWindowMock, WindowsWindowMock } from './_components/window-mocks';

export const metadata = constructMetadata({
  title: 'Download',
  description: 'Download Kensa for macOS and Windows. Builds are unsigned, and this page shows how to open them.'
});

const TEXT_LINK = 'text-muted-foreground text-link text-sm';

export default async function DownloadPage() {
  const release = await getLatestRelease();

  return (
    <PageShell>
      <section className='relative overflow-hidden'>
        <EngravedField className='absolute inset-0 size-full mask-[radial-gradient(ellipse_40%_70%_at_50%_45%,transparent_55%,#000_100%)]' />
        <PageContainer>
          <div className='relative flex flex-col items-center gap-5.5 pt-[clamp(48px,6cqw,88px)] pb-[clamp(48px,6cqw,80px)] text-center'>
            <Image src='/brand/icon-1024.png' alt='' width={148} height={148} priority />
            <h1 className='text-[clamp(40px,5.4cqw,72px)] leading-[1.04] font-semibold tracking-[-0.045em]'>
              <span className='metal-text inline-block'>Download Kensa</span>
            </h1>
            <p className='text-muted-foreground flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[15px]'>
              <span>
                Version <span className='text-foreground font-mono'>{release.version}</span>
                {isPreview(release.version) ? ' preview' : null}
              </span>
              <span>Released {release.publishedOn}</span>
              <Link href='/changelog' className='text-foreground text-link'>
                What&apos;s new
              </Link>
            </p>
          </div>
        </PageContainer>
      </section>
      <PageContainer>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-5'>
          <PlatformCard
            name='macOS'
            summary='One universal build for Apple silicon and Intel Macs.'
            requirement='macOS 10.15 or later'
            platform='mac'
            mock={<MacWindowMock />}
            actions={
              <>
                <KensaButton
                  href={downloadUrl(release, '.dmg')}
                  variant='primary'
                  icon={<FaApple aria-hidden='true' />}
                  subline={`Universal, .dmg, ${release.version}`}
                >
                  Download for macOS
                </KensaButton>
                <Link href='#files' className={TEXT_LINK}>
                  Other formats
                </Link>
              </>
            }
          />
          <PlatformCard
            name='Windows'
            summary="A 64-bit installer that sets up WebView2 if it's missing."
            requirement='Windows 10 or 11, x64'
            platform='windows'
            mock={<WindowsWindowMock />}
            actions={
              <>
                <KensaButton
                  href={downloadUrl(release, '-setup.exe')}
                  variant='primary'
                  icon={<FaWindows aria-hidden='true' />}
                  subline={`x64 installer, .exe, ${release.version}`}
                >
                  Download for Windows
                </KensaButton>
                <Link href='#files' className={TEXT_LINK}>
                  .msi for managed installs
                </Link>
              </>
            }
          />
        </div>
      </PageContainer>
      <PageContainer>
        <div id='unsigned' className='scroll-mt-20 pt-[clamp(80px,10cqw,128px)]'>
          <SectionIntro title='Opening an unsigned build'>
            Kensa isn&apos;t signed or notarised yet, so your system will warn you the first time you open it.
            That&apos;s expected. Here&apos;s how to get past it once.
          </SectionIntro>
          <UnsignedSteps />
        </div>
      </PageContainer>
      <PageContainer>
        <div id='files' className='scroll-mt-20 pt-[clamp(80px,10cqw,128px)]'>
          <SectionIntro title='Every file in this release'>
            Check a download against its SHA-256 before you open it, especially if it came from a mirror.
          </SectionIntro>
          <FilesTable files={release.files} />
        </div>
      </PageContainer>
      <PageContainer>
        <div className='py-[clamp(80px,10cqw,128px)]'>
          <div className='plate flex flex-wrap items-center gap-6 px-7 py-6.5'>
            <div className='flex flex-[1_1_320px] flex-col gap-1.5'>
              <span className='text-[17px] font-semibold'>Older versions</span>
              <span className='text-muted-foreground text-[15px]'>
                Every earlier build and its notes are in the changelog.
              </span>
            </div>
            <KensaButton href='/changelog' variant='solid' size='md' icon={<FaRss aria-hidden='true' />}>
              Read the changelog
            </KensaButton>
          </div>
        </div>
      </PageContainer>
    </PageShell>
  );
}
