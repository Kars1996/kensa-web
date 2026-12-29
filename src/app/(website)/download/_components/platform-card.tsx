'use client';

import { useDetectedOs } from '@/hooks/use-detected-os';

type Props = {
  name: string;
  summary: string;
  requirement: string;
  mock: React.ReactNode;
  actions: React.ReactNode;
  platform: 'mac' | 'windows';
};

export function PlatformCard({ name, summary, requirement, mock, actions, platform }: Props) {
  const highlighted = useDetectedOs() === platform;

  return (
    <div className='plate flex flex-col gap-5.5 p-7'>
      <div className='flex h-[120px] items-center'>{mock}</div>
      <div className='flex flex-col gap-1.5'>
        <div className='flex items-center gap-3'>
          <h2 className='text-[28px] font-semibold tracking-[-0.025em]'>{name}</h2>
          {highlighted ? (
            <span className='rounded-[9px] bg-white/8 px-2.5 py-1 text-[12.5px] font-medium'>
              Looks like you&apos;re on this
            </span>
          ) : null}
        </div>
        <span className='text-muted-foreground text-[15px]'>{summary}</span>
      </div>
      <div className='flex flex-wrap items-center gap-x-4.5 gap-y-3'>{actions}</div>
      <span className='text-subtle font-mono text-[12.5px]'>{requirement}</span>
    </div>
  );
}
