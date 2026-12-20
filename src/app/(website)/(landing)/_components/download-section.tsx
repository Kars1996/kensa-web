import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

import { AsciiField } from '@/components/global/ascii-field';
import { getLatestRelease, isPreview } from '@/lib/releases';

import { DownloadButtons } from './download-buttons';

export async function DownloadSection() {
  const release = await getLatestRelease();

  return (
    <section id='download' className='@container relative overflow-hidden'>
      <div
        aria-hidden='true'
        className='absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_36%_50%_at_50%_50%,transparent_40%,#000_100%)]'
      >
        <AsciiField />
      </div>
      <div
        aria-hidden='true'
        className='absolute inset-x-0 bottom-0 h-[120px] bg-linear-to-b from-transparent to-background to-85%'
      />
      <div
        aria-hidden='true'
        className='absolute inset-x-0 top-0 h-16 bg-linear-to-b from-background to-transparent'
      />
      <div className='relative z-10 mx-auto flex max-w-[1200px] flex-col items-center gap-[26px] px-[clamp(20px,4cqw,48px)] pt-[clamp(110px,14cqw,180px)] pb-[clamp(90px,10cqw,140px)] text-center'>
        <Image src='/brand/icon-1024.png' alt='Kensa app icon' width={132} height={132} />
        <h2 className='bg-linear-to-b from-white from-30% to-[#A9ACB4] bg-clip-text text-[clamp(40px,6cqw,84px)] leading-[1.02] font-semibold tracking-[-0.04em] text-transparent'>
          Review what matters.
        </h2>
        <p className='text-muted-foreground max-w-[520px] text-lg leading-[1.6]'>
          Download the preview, connect your GitLab and see your first merge request sorted in about two minutes.
        </p>
        <div className='[&>div]:justify-center'>
          <DownloadButtons />
        </div>
        <Link
          href='/docs'
          className='inline-flex items-center gap-2 text-sm text-[#D9D7D1] underline decoration-[rgb(242_241_238/0.25)] underline-offset-[5px]'
        >
          Read the docs first
          <FaArrowRight className='size-3.5' aria-hidden='true' />
        </Link>
        <span className='text-subtle text-[13px]'>
          {release.version}
          {isPreview(release.version) ? ' preview' : null} · builds aren&apos;t signed yet,{' '}
          <Link href='/download#unsigned' className='text-[#D9D7D1]'>
            here&apos;s how to open them
          </Link>
        </span>
      </div>
    </section>
  );
}
