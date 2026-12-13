import Link from 'next/link';

import { cn } from '@/lib/utils';

type Props = {
  href: string;
  variant: 'primary' | 'solid';
  size?: 'md' | 'lg';
  icon: React.ReactNode;
  subline?: string;
  children: React.ReactNode;
};

const VARIANTS = {
  primary: {
    link: 'bg-linear-to-b from-white to-[#E4E3DE] text-[#141413] shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgb(20_20_19/0.14),0_0_0_1px_rgb(255_255_255/0.22),0_10px_28px_-8px_rgb(255_255_255/0.22),0_2px_4px_rgb(0_0_0/0.45)]',
    chip: 'bg-[#141413] text-white',
    subline: 'text-[#5F5E59]'
  },
  solid: {
    link: 'bg-linear-to-b from-[#2B2B29] to-[#1E1E1C] text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_0_0_1px_rgb(255_255_255/0.1),0_8px_22px_-6px_rgb(0_0_0/0.6)]',
    chip: 'bg-[#3A3A37] text-foreground',
    subline: 'text-subtle'
  }
} as const;

export function ActionLink({ href, variant, size = 'lg', icon, subline, children }: Props) {
  const styles = VARIANTS[variant];
  const large = size === 'lg';
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-3 font-semibold tracking-[-0.005em] whitespace-nowrap',
        large ? 'min-h-14 rounded-[14px] pr-5 pl-2.5 text-[15.5px]' : 'min-h-11 rounded-xl px-4.5 text-[14.5px]',
        styles.link
      )}
    >
      <span
        className={cn(
          'flex flex-none items-center justify-center shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]',
          large ? 'size-9 rounded-[11px]' : 'size-6.5 rounded-lg',
          styles.chip
        )}
      >
        {icon}
      </span>
      <span className='flex flex-col items-start leading-[1.15]'>
        <span>{children}</span>
        {subline ? (
          <span className={cn('mt-[3px] font-mono text-[11.5px] font-normal', styles.subline)}>{subline}</span>
        ) : null}
      </span>
    </Link>
  );
}
