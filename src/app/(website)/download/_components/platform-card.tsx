'use client';

import { useDetectedOs } from '@/hooks/use-detected-os';
import { cn } from '@/lib/utils';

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
    <div
      className={cn(
        'relative flex flex-col gap-5.5 rounded-[22px] bg-linear-to-b from-[#141413] to-[#0F0F0E] p-7',
        highlighted
          ? 'shadow-[0_0_0_1px_rgb(214_166_245/0.45),0_0_0_5px_rgb(177_108_234/0.1),0_30px_80px_rgb(0_0_0/0.5)]'
          : 'ring-1 ring-white/8'
      )}
    >
      {highlighted ? (
        <span className='absolute top-[18px] right-[18px] inline-flex h-[26px] items-center gap-1.5 rounded-[13px] bg-violet/14 px-2.5 text-[12.5px] font-medium text-[#D6A6F5]'>
          <span className='size-1.5 rounded-full bg-current' />
          Looks like you&apos;re on this
        </span>
      ) : null}
      <div className='flex h-[120px] items-center'>{mock}</div>
      <div className='flex flex-col gap-1.5'>
        <h2 className='text-[28px] font-semibold tracking-[-0.025em]'>{name}</h2>
        <span className='text-muted-foreground text-[15px]'>{summary}</span>
      </div>
      <div className='flex flex-wrap items-center gap-x-4.5 gap-y-3'>{actions}</div>
      <span className='text-subtle font-mono text-[12.5px]'>{requirement}</span>
    </div>
  );
}
