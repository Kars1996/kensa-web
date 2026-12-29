import { cn } from '@/lib/utils';

type Props = {
  label: string;
  sublabel: string;
  badge?: string;
  badgeClassName?: string;
  current?: boolean;
  children: React.ReactNode;
};

export function TimelineEntry({ label, sublabel, badge, badgeClassName, current = false, children }: Props) {
  return (
    <div className='flex flex-wrap gap-x-12 gap-y-5 pb-18'>
      <div className='flex flex-[0_0_200px] flex-col gap-2'>
        <span className={cn('font-mono text-[22px] font-medium tracking-[-0.01em]', current ? 'text-foreground' : 'text-subtle')}>
          {label}
        </span>
        <span className='text-subtle text-sm'>{sublabel}</span>
        {badge ? (
          <span className={cn('inline-flex h-6 items-center self-start rounded-[7px] px-[9px] text-[12.5px] font-medium', badgeClassName)}>
            {badge}
          </span>
        ) : null}
      </div>
      <div
        className={cn(
          'relative min-w-0 flex-[1_1_520px] pl-8 shadow-[inset_1px_0_0_rgb(255_255_255/0.05)]',
          current && 'shadow-[inset_1px_0_0_rgb(255_255_255/0.08)]'
        )}
      >
        <span
          aria-hidden='true'
          className={cn(
            'absolute top-2 -left-[7px] size-3.5 rounded-full',
            current
              ? 'bg-linear-to-b from-white to-[#b9bcc3] shadow-[0_0_0_4px_var(--background),0_4px_6px_#000a]'
              : 'bg-well shadow-[0_0_0_4px_var(--background),inset_0_1px_3px_#000,0_1px_0_1px_#ffffff24]'
          )}
        />
        {children}
      </div>
    </div>
  );
}
