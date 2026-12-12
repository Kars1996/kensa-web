import Link from 'next/link';
import { FaArrowRight, FaGithub, FaGitlab } from 'react-icons/fa';

import { AsciiField } from '@/components/global/ascii-field';
import { AzureDevopsIcon } from '@/components/global/azure-devops-icon';
import { DiffHeading, Highlight, HunkChip } from '@/components/global/diff-heading';

import { AppMock } from './app-mock';
import { DownloadButtons } from './download-buttons';

const PLATFORMS = [
  { name: 'GitLab', note: 'self-managed and .com', color: '#FC6D26', Icon: FaGitlab },
  { name: 'GitHub', note: '.com and Enterprise Server', color: '#E4E2DC', Icon: FaGithub },
  { name: 'Azure DevOps', note: 'Services', color: '#4C9CF0', Icon: AzureDevopsIcon }
] as const;

export function Hero() {
  return (
    <section id='top' className='@container relative overflow-hidden pt-0'>
      <div
        aria-hidden='true'
        className='absolute inset-0 overflow-hidden [mask-image:linear-gradient(90deg,rgb(0_0_0/0.1)_8%,rgb(0_0_0/0.3)_48%,#000_86%)]'
      >
        <AsciiField />
      </div>
      <div aria-hidden='true' className='absolute inset-x-0 bottom-0 h-[120px] bg-linear-to-b from-transparent to-background to-85%' />
      <div aria-hidden='true' className='absolute inset-x-0 top-0 h-16 bg-linear-to-b from-background to-transparent' />
      <div className='relative z-[2] mx-auto max-w-[1200px] px-[clamp(20px,4cqw,48px)] pt-[clamp(40px,7cqw,96px)]'>
        <div className='flex min-w-0 flex-col gap-7'>
          <Link
            href='/download'
            className='text-[#D9D7D1] inline-flex h-[30px] items-center gap-2.5 self-start rounded-[15px] bg-white/5 pr-3 pl-1.5 text-[13px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'
          >
            <span className='rounded-[10px] bg-[linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)] px-2 py-0.5 font-mono text-[11.5px] leading-4 text-white'>
              0.1
            </span>
            Preview for macOS and Windows
            <FaArrowRight className='text-subtle size-3 flex-none' />
          </Link>
          <div className='flex flex-col gap-3'>
            <HunkChip range='@@ −1 +1 @@' label='review.md' />
            <DiffHeading
              as='h1'
              removed='Read every line.'
              added={
                <>
                  Review <Highlight>what matters</Highlight>.
                </>
              }
              className='text-[clamp(36px,5cqw,68px)]'
            />
          </div>
          <p className='text-muted-foreground m-0 max-w-[620px] text-lg leading-[1.6]'>
            Kensa is a desktop app for code review on GitLab, GitHub and Azure DevOps. Files that need a human go to the top,
            lockfiles and generated code fold away, and you can review your own commits before they ever leave your
            machine.
          </p>
          <DownloadButtons />
          <div className='text-subtle flex flex-wrap items-center gap-x-[18px] gap-y-2.5 text-[13.5px]'>
            <span>Works with</span>
            {PLATFORMS.map((platform) => (
              <span key={platform.name} className='inline-flex items-center gap-2 text-[#D9D7D1]'>
                <platform.Icon className='size-3.5' style={{ color: platform.color }} />
                {platform.name}
                <span className='text-subtle'>{platform.note}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <AppMock />
    </section>
  );
}
