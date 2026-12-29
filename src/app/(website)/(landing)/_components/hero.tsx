import Link from 'next/link';
import { getImageProps } from 'next/image';
import { FaGithub, FaGitlab } from 'react-icons/fa';

import { AzureDevopsIcon } from '@/components/global/azure-devops-icon';
import { EngravedField } from '@/components/global/engraved-field';
import { cn } from '@/lib/utils';

import { AppMock } from './app-mock';
import { DownloadButtons } from './download-buttons';

const PLATFORMS = [
  { name: 'GitLab', note: 'self-managed and .com', Icon: FaGitlab },
  { name: 'GitHub', note: '.com and Enterprise Server', Icon: FaGithub },
  { name: 'Azure DevOps', note: 'Services', Icon: AzureDevopsIcon }
] as const;

function HeadlinePlate({ light, className }: { light: 'lit' | 'off'; className?: string }) {
  const shared = { alt: '', sizes: '100vw', loading: 'eager', fetchPriority: 'high' } as const;
  const { props: wide } = getImageProps({ ...shared, src: `/brand/hero-wide-${light}.jpg`, width: 2880, height: 1120 });
  const { props: narrow } = getImageProps({ ...shared, src: `/brand/hero-narrow-${light}.jpg`, width: 780, height: 800 });

  return (
    <picture className={cn('block', className)}>
      <source media='(min-width: 760px)' srcSet={wide.srcSet} sizes='100vw' width={2880} height={1120} />
      <img {...narrow} className='block h-auto w-full' />
    </picture>
  );
}

export function Hero() {
  return (
    <section id='top'>
      <div className='relative'>
        <h1 className='relative'>
          <span className='sr-only'>Review what matters.</span>
          <HeadlinePlate light='off' />
          <HeadlinePlate
            light='lit'
            className='animate-light-out absolute inset-0 [--lit:84%] [clip-path:inset(0_var(--lit)_0_0)] min-[760px]:[--lit:83.1%]'
          />
        </h1>
        <div className='text-subtle relative z-[2] -mt-13 flex flex-wrap gap-x-3 px-5 pb-7 font-mono text-sm min-[760px]:absolute min-[760px]:top-[24%] min-[760px]:right-[8%] min-[760px]:left-[18.75%] min-[760px]:m-0 min-[760px]:justify-between min-[760px]:p-0'>
          <span className='flex gap-4'>
            <span>@@ −1 +1 @@</span>
            <span>review.md</span>
          </span>
          <Link href='/download' className='text-link'>
            Preview for macOS and Windows
          </Link>
        </div>
      </div>
      <div className='relative grid gap-7 px-5 pt-1 min-[760px]:pr-[8%] min-[760px]:pl-[18.75%]'>
        <EngravedField className='absolute -top-10 right-0 h-[calc(100%+80px)] w-full opacity-45 min-[760px]:w-[44%] min-[760px]:opacity-100' />
        <p className='text-muted-foreground relative max-w-[600px] text-lg text-pretty'>
          Kensa is a desktop app for code review on GitLab, GitHub and Azure DevOps. Files that need a human go to the
          top, lockfiles and generated code fold away, and you can review your own commits before they ever leave your
          machine.
        </p>
        <div className='relative'>
          <DownloadButtons />
        </div>
        <div className='text-muted-foreground relative flex flex-wrap gap-x-[22px] gap-y-2 text-[15px]'>
          <span>Works with</span>
          {PLATFORMS.map((platform) => (
            <span key={platform.name} className='inline-flex items-center gap-2'>
              <platform.Icon className='size-[15px] flex-none' />
              <span>
                <span className='text-foreground font-medium'>{platform.name}</span> {platform.note}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className='min-[900px]:pl-14'>
        <AppMock />
      </div>
    </section>
  );
}
