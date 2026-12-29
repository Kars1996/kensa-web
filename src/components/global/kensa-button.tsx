import Link from 'next/link';

import { cn } from '@/lib/utils';

const VARIANTS = {
  primary: 'metal',
  solid: 'metal-dark'
} as const;

const SIZES = {
  lg: 'min-h-[58px] rounded-[14px] pr-[22px] pl-4 text-base [&>svg]:size-6',
  md: 'min-h-11 rounded-[12px] px-4 text-[15px] [&>svg]:size-4',
  sm: 'min-h-[38px] rounded-[10px] px-4 text-sm [&>svg]:size-3.5'
} as const;

type Props = {
  variant: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  href: string;
  icon?: React.ReactNode;
  subline?: string;
  children: React.ReactNode;
};

export function KensaButton({ variant, size = 'lg', href, icon, subline, children }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center gap-3 text-left leading-tight font-semibold whitespace-nowrap transition-[filter,translate] duration-200 hover:brightness-108 active:translate-y-px [&>svg]:flex-none',
        VARIANTS[variant],
        SIZES[size]
      )}
    >
      {icon}
      <span>
        {children}
        {subline ? <span className='block font-mono text-xs leading-[1.4] font-normal opacity-72'>{subline}</span> : null}
      </span>
    </Link>
  );
}
