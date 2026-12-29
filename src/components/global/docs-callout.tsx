import { FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';

import { cn } from '@/lib/utils';

type Props = {
  type?: 'info' | 'warn';
  children: React.ReactNode;
};

export function DocsCallout({ type = 'info', children }: Props) {
  const warn = type === 'warn';
  const Icon = warn ? FaExclamationTriangle : FaInfoCircle;

  return (
    <div
      className={cn(
        'text-code my-5 flex gap-3 rounded-[14px] px-[18px] py-4 text-[15px] leading-[1.55]',
        warn ? 'bg-warning/7 [&_a]:text-warning' : '[&_a]:text-foreground bg-white/5'
      )}
    >
      <Icon className={cn('mt-[3px] size-[17px] shrink-0', warn ? 'text-warning' : 'text-foreground')} aria-hidden='true' />
      <div className='min-w-0 flex-1 [&>p]:my-0'>{children}</div>
    </div>
  );
}
