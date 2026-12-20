import Link from 'next/link';
import { FaApple, FaArrowRight, FaRss, FaWindows } from 'react-icons/fa';

import { AsciiField } from '@/components/global/ascii-field';
import { constructMetadata } from '@/lib/custom/meta';
import { downloadUrl, getLatestRelease, isPreview } from '@/lib/releases';

import { ActionLink } from '../_components/action-link';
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

const TEXT_LINK = 'text-muted-foreground hover:text-foreground text-sm underline decoration-white/25 underline-offset-4';

export default async function DownloadPage() {
  const release = await getLatestRelease();

  return (
    <PageShell>
      <section className='relative overflow-hidden'>
        <div
          aria-hidden='true'
          className='absolute inset-0 mask-[radial-gradient(ellipse_34%_60%_at_50%_40%,transparent_40%,#000_100%)]'
        >
          <AsciiField className='absolute inset-0 size-full' strength={0.8} />
        </div>
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 bottom-0 h-[120px] bg-linear-to-b from-transparent to-background to-85%'
        />
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-background to-transparent'
        />
        <PageContainer>
          <div className='relative flex flex-col items-center gap-5.5 pt-[clamp(64px,8cqw,112px)] pb-[clamp(48px,6cqw,80px)] text-center'>
            <span className='bg-inset flex size-[120px] items-center justify-center rounded-[27px] ring-1 ring-white/10'>
              <svg viewBox='0 0 16 16' className='size-16' fill='none' stroke='#F2F1EE' strokeWidth='1.9' strokeLinecap='round' aria-hidden='true'>
                <path d='M3 6.25h5M5.5 3.75v5M8 12.25h5' />
              </svg>
            </span>
            <h1 className='text-[clamp(40px,5.4cqw,72px)] leading-[1.04] font-semibold tracking-[-0.04em]'>
              Download Kensa
            </h1>
            <p className='text-muted-foreground flex flex-wrap justify-center gap-x-3.5 gap-y-1.5 text-[15px]'>
              <span>
                Version <span className='text-foreground font-mono'>{release.version}</span>
              </span>
              {isPreview(release.version) ? (
                <>
                  <span className='text-[#5E5D58]'>·</span>
                  <span>Preview</span>
                </>
              ) : null}
              <span className='text-[#5E5D58]'>·</span>
              <span>Released {release.publishedOn}</span>
              <span className='text-[#5E5D58]'>·</span>
              <Link href='/changelog' className='text-foreground hover:underline'>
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
                <ActionLink
                  href={downloadUrl(release, '.dmg')}
                  variant='primary'
                  icon={<FaApple className='size-5' />}
                  subline={`Universal · .dmg · ${release.version}`}
                >
                  Download for macOS
                </ActionLink>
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
                <ActionLink
                  href={downloadUrl(release, '-setup.exe')}
                  variant='solid'
                  icon={<FaWindows className='size-5' />}
                  subline={`x64 installer · .exe · ${release.version}`}
                >
                  Download for Windows
                </ActionLink>
                <Link href='#files' className={TEXT_LINK}>
                  .msi for managed installs
                </Link>
              </>
            }
          />
        </div>
      </PageContainer>
      <PageContainer>
        <div id='unsigned' className='scroll-mt-6 pt-[clamp(80px,10cqw,128px)]'>
          <SectionIntro eyebrow='First launch' title='Opening an unsigned build'>
            Kensa isn&apos;t signed or notarised yet, so your system will warn you the first time you open it.
            That&apos;s expected. Here&apos;s how to get past it once.
          </SectionIntro>
          <UnsignedSteps />
        </div>
      </PageContainer>
      <PageContainer>
        <div id='files' className='scroll-mt-6 pt-[clamp(80px,10cqw,128px)]'>
          <SectionIntro eyebrow='All files' title='Every file in this release'>
            Check a download against its SHA-256 before you open it, especially if it came from a mirror.
          </SectionIntro>
          <FilesTable files={release.files} />
        </div>
      </PageContainer>
      <PageContainer>
        <div className='py-[clamp(80px,10cqw,128px)]'>
          <div className='bg-well flex flex-wrap items-center gap-6 rounded-[18px] px-7 py-6.5 ring-1 ring-white/8'>
            <div className='flex flex-[1_1_320px] flex-col gap-1.5'>
              <span className='text-[17px] font-semibold'>Older versions</span>
              <span className='text-muted-foreground text-[15px]'>
                Every earlier build and its notes are in the changelog.
              </span>
            </div>
            <ActionLink href='/changelog' variant='solid' size='md' icon={<FaRss className='size-3.5' />}>
              <span className='inline-flex items-center gap-1'>
                Read the changelog
                <FaArrowRight className='ml-1 size-3.5 opacity-70' aria-hidden='true' />
              </span>
            </ActionLink>
          </div>
        </div>
      </PageContainer>
    </PageShell>
  );
}
