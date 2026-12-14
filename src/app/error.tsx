'use client';

import Link from 'next/link';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4 text-center'>
      <p className='text-subtle font-mono text-sm'>Error</p>
      <h1 className='text-3xl font-semibold tracking-tight'>Something went wrong</h1>
      <div className='flex gap-3 text-sm font-medium'>
        <button type='button' onClick={reset} className='rounded-xl bg-white px-5 py-3 text-[#141413]'>
          Try again
        </button>
        <Link href='/' className='bg-card rounded-xl px-5 py-3 ring-1 ring-white/12'>
          Back to Kensa
        </Link>
      </div>
    </div>
  );
}
