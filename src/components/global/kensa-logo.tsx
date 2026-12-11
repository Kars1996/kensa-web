import { website } from '@/constants';

export function KensaLogo() {
  return (
    <span className='text-foreground inline-flex items-center gap-2.5'>
      <span className='grid size-7 flex-none place-items-center rounded-[6.3px] bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'>
        <svg viewBox='0 0 16 16' width='17' height='17' className='flex-none' aria-hidden='true'>
          <path d='M3 6.25h5M5.5 3.75v5M8 12.25h5' stroke='#F2F1EE' strokeWidth='1.9' strokeLinecap='round' fill='none' />
        </svg>
      </span>
      <span className='text-[17px] font-semibold tracking-[-0.02em]'>{website.name}</span>
    </span>
  );
}
