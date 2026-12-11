import Link from 'next/link';

import { cn } from '@/lib/utils';

const VARIANTS = {
  primary: {
    button:
      'bg-linear-to-b from-white to-[#E4E3DE] text-[#141413] shadow-[inset_0_1px_0_#fff,inset_0_-1px_0_rgb(20_20_19/0.14),0_0_0_1px_rgb(255_255_255/0.22),0_10px_28px_-8px_rgb(255_255_255/0.22),0_2px_4px_rgb(0_0_0/0.45)]',
    chip: 'bg-[#141413] text-white',
    subline: 'text-[#5F5E59]'
  },
  solid: {
    button:
      'bg-linear-to-b from-[#2B2B29] to-[#1E1E1C] text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_0_0_1px_rgb(255_255_255/0.1),0_8px_22px_-6px_rgb(0_0_0/0.6)]',
    chip: 'bg-[#3A3A37] text-foreground',
    subline: 'text-subtle'
  },
  brand: {
    button:
      'border border-transparent [background:linear-gradient(180deg,#1C1B1E,#121113)_padding-box,linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)_border-box] text-white shadow-[0_0_20px_-4px_rgb(255_94_105/0.28),inset_0_1px_0_rgb(255_255_255/0.08)]',
    chip: 'bg-[linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)] text-white',
    subline: 'text-subtle'
  }
} as const;

const SIZES = {
  lg: {
    button: 'min-h-14 rounded-[14px] pr-5 pl-2.5 text-[15.5px]',
    chip: 'size-9 rounded-[11px] text-xl'
  },
  md: {
    button: 'min-h-11 rounded-xl px-[18px] text-[14.5px]',
    chip: 'size-[26px] rounded-lg text-sm'
  },
  sm: {
    button: 'min-h-9 rounded-[10px] px-3.5 text-[13.5px]',
    chip: 'size-[22px] rounded-[7px] text-xs'
  }
} as const;

type Props = {
  variant: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  icon: React.ReactNode;
  subline?: string;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<'button'>, 'className' | 'children'>;

export function KensaButton({ variant, size = 'lg', icon, subline, href, className, children, ...rest }: Props) {
  const v = VARIANTS[variant];
  const s = SIZES[size];
  const classes = cn(
    'box-border inline-flex items-center justify-start gap-3 font-semibold tracking-[-0.005em] whitespace-nowrap no-underline hover:no-underline',
    v.button,
    s.button,
    className
  );
  const body = (
    <>
      <span
        className={cn(
          'grid flex-none place-items-center shadow-[inset_0_1px_0_rgb(255_255_255/0.15)]',
          v.chip,
          s.chip
        )}
      >
        {icon}
      </span>
      {subline ? (
        <span className='flex flex-col items-start leading-[1.15]'>
          <span>{children}</span>
          <span className={cn('mt-[3px] font-mono text-[11.5px] font-normal', v.subline)}>{subline}</span>
        </span>
      ) : (
        <span>{children}</span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  }
  return (
    <button type='button' className={classes} {...rest}>
      {body}
    </button>
  );
}
