import Image from 'next/image';

import { website } from '@/constants';

export function KensaLogo() {
  return (
    <span className='text-foreground flex items-center gap-3'>
      <Image src='/brand/icon-1024.png' alt='' width={34} height={34} className='flex-none' />
      <span className='text-[19px] font-semibold tracking-[-0.02em]'>{website.name}</span>
    </span>
  );
}
