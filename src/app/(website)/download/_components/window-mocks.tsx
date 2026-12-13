function MockBody() {
  return (
    <div className='flex items-center gap-3 px-3.5 pt-1.5 pb-4'>
      <span className='bg-inset flex size-12 flex-none items-center justify-center rounded-[11px] ring-1 ring-white/10'>
        <svg viewBox='0 0 16 16' className='size-7' fill='none' stroke='#F2F1EE' strokeWidth='1.9' strokeLinecap='round' aria-hidden='true'>
          <path d='M3 6.25h5M5.5 3.75v5M8 12.25h5' />
        </svg>
      </span>
      <div className='flex flex-1 flex-col gap-1.5'>
        <span className='h-[7px] w-4/5 rounded-[3px] bg-[#2C2C29]' />
        <span className='h-[7px] w-[55%] rounded-[3px] bg-[#2C2C29]' />
      </div>
    </div>
  );
}

const FRAME = 'w-[200px] overflow-hidden bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_20px_40px_rgb(0_0_0/0.4)]';

export function TrafficLights() {
  return (
    <span className='flex gap-1.5' aria-hidden='true'>
      <span className='size-3 rounded-full bg-[#FF5F57]' />
      <span className='size-3 rounded-full bg-[#FEBC2E]' />
      <span className='size-3 rounded-full bg-[#28C840]' />
    </span>
  );
}

export function MacWindowMock() {
  return (
    <div aria-hidden='true' className={`${FRAME} rounded-xl`}>
      <div className='px-3 py-2.5'>
        <TrafficLights />
      </div>
      <MockBody />
    </div>
  );
}

export function WindowsWindowMock() {
  return (
    <div aria-hidden='true' className={`${FRAME} rounded-lg`}>
      <div className='text-subtle flex h-[30px] items-center justify-end gap-3 pr-3.5 font-mono text-[11px] leading-none'>
        <span>—</span>
        <span>□</span>
        <span>✕</span>
      </div>
      <MockBody />
    </div>
  );
}
