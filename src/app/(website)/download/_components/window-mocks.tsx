import Image from 'next/image';

function MockBody() {
  return (
    <div className='flex items-center gap-3 px-3.5 pt-1.5 pb-4'>
      <Image src='/brand/icon-1024.png' alt='' width={52} height={52} className='flex-none' />
      <div className='flex flex-1 flex-col gap-1.5'>
        <span className='h-[7px] w-4/5 rounded-[3px] bg-[#3a3c41]' />
        <span className='h-[7px] w-[55%] rounded-[3px] bg-[#3a3c41]' />
      </div>
    </div>
  );
}

const FRAME = 'w-[200px] overflow-hidden bg-[#1f2023] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08),0_14px_28px_rgb(0_0_0/0.35)]';

export function TrafficLights() {
  return (
    <span className='flex gap-1.5' aria-hidden='true'>
      <span className='size-3 rounded-full bg-[#ff5f57]' />
      <span className='size-3 rounded-full bg-[#febc2e]' />
      <span className='size-3 rounded-full bg-[#28c840]' />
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
