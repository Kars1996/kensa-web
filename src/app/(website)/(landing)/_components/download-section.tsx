import Image from 'next/image';
import Link from 'next/link';

import { DownloadButtons } from './download-buttons';

export function DownloadSection() {
  return (
    <section id='download' className='grid justify-items-center gap-5.5 px-5 py-30 text-center'>
      <Image src='/brand/icon-1024.png' alt='Kensa app icon' width={148} height={148} />
      <h2 className='display-size font-semibold text-balance'>
        <span className='metal-text'>Review what matters.</span>
      </h2>
      <p className='text-muted-foreground max-w-[520px] text-lg text-pretty'>
        Download the preview, connect your GitLab and see your first merge request sorted in about two minutes.
      </p>
      <div className='[&>div]:justify-center'>
        <DownloadButtons />
      </div>
      <Link href='/docs' className='text-link text-muted-foreground text-[15px]'>
        Read the docs first
      </Link>
      <p className='text-muted-foreground text-sm'>
        Builds aren&apos;t signed yet,{' '}
        <Link href='/download#unsigned' className='text-link'>
          here&apos;s how to open them
        </Link>
      </p>
    </section>
  );
}
