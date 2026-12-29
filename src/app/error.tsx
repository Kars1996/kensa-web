'use client';

import { KensaButton } from '@/components/global/kensa-button';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-6 text-center'>
      <h1 className='text-3xl font-semibold tracking-tight'>Something went wrong</h1>
      <div className='flex gap-3'>
        <button
          type='button'
          onClick={reset}
          className='metal min-h-11 rounded-[12px] px-4 text-[15px] font-semibold transition-[filter] duration-200 hover:brightness-108'
        >
          Try again
        </button>
        <KensaButton href='/' variant='solid' size='md'>
          Back to Kensa
        </KensaButton>
      </div>
    </div>
  );
}
