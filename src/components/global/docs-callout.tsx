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
        'my-5 flex gap-3 rounded-[14px] px-[18px] py-4 text-[15px] leading-[1.55] text-[#C9C7C1]',
        warn
          ? 'bg-[#F2B46B]/[0.07] shadow-[inset_0_0_0_1px_rgb(242_180_107/0.2)] [&_a]:text-[#F2B46B]'
          : 'bg-[#B16CEA]/[0.07] shadow-[inset_0_0_0_1px_rgb(177_108_234/0.2)] [&_a]:text-[#D6A6F5]'
      )}
    >
      <Icon className={cn('mt-[3px] size-[17px] shrink-0', warn ? 'text-[#F2B46B]' : 'text-[#D6A6F5]')} aria-hidden='true' />
      <div className='min-w-0 flex-1 [&>p]:my-0'>{children}</div>
    </div>
  );
}
