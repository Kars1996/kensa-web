import { cn } from '@/lib/utils';

import { MockRow } from './mock-ui';

const PANE = 'grid flex-1 content-center gap-[9px] rounded-[10px] bg-[#1f2023] p-3.5';

function Bars({ widths, changed }: { widths: readonly number[]; changed?: string }) {
  return widths.map((width, index) => (
    <span
      key={index}
      className={cn('h-[7px] rounded-full bg-[#3a3c41]', changed && index % 2 === 1 && changed)}
      style={{ width: `${width}%` }}
    />
  ));
}

export function SplitUnifiedMock() {
  return (
    <div className='flex h-full gap-2.5'>
      <div className={PANE}>
        <Bars widths={[90, 60, 75, 50, 82]} changed='bg-[#c93a28]' />
      </div>
      <div className={PANE}>
        <Bars widths={[90, 70, 75, 64, 82]} changed='bg-success' />
      </div>
    </div>
  );
}

export function ThreadMock() {
  return (
    <>
      <div className='text-subtle'>
        <span className='text-foreground font-semibold'>Dana</span> suggested
      </div>
      <div className='overflow-hidden rounded-[9px] font-mono text-xs leading-5 whitespace-nowrap'>
        <div className='bg-[#3a1712] px-2.5 py-1 text-[#ff9a86]'>− if (!payload) return</div>
        <div className='bg-[#14301f] px-2.5 py-1 text-[#8fe0b1]'>+ if (!payload) throw new AuthError()</div>
      </div>
      <div className='mt-1 flex gap-2'>
        <MockRow className='min-h-7'>Reply</MockRow>
        <MockRow className='min-h-7 bg-linear-to-b from-white to-[#b9bcc3] text-[#141517]'>Apply</MockRow>
      </div>
    </>
  );
}

export function PaletteMock() {
  return (
    <>
      <div className='px-3 pb-1 text-[15px]'>
        check out
        <span className='animate-caret bg-foreground ml-px inline-block h-4 w-[1.5px] align-[-3px]' />
      </div>
      <MockRow>Check out feat/token-version</MockRow>
      <div className='text-subtle px-3 py-1'>Open in editor</div>
      <div className='text-subtle px-3'>Approve !482</div>
    </>
  );
}

export function MenuBarMock() {
  return (
    <>
      <div className='text-subtle flex items-center justify-end gap-3.5 text-xs'>
        <span className='text-foreground font-semibold'>+− 5</span>
        Thu 10 Dec 09:41
      </div>
      <MockRow>!482 Rotate session tokens</MockRow>
      <div className='text-subtle px-3 py-1'>!479 Rate-limit the waitlist</div>
      <div className='text-subtle px-3'>!476 Health check timeout</div>
    </>
  );
}

const JOBS = [
  { label: 'build', color: 'bg-success' },
  { label: 'test', color: 'bg-success' },
  { label: 'lint', color: 'bg-warning' },
  { label: 'deploy', color: 'bg-[#3a3c41]' }
] as const;

export function PipelineMock() {
  return (
    <div className='text-muted-foreground flex justify-around'>
      {JOBS.map((job) => (
        <div key={job.label} className='grid justify-items-center gap-2'>
          <span className={cn('size-[26px] rounded-full', job.color)} />
          {job.label}
        </div>
      ))}
    </div>
  );
}

const TRAFFIC_LIGHTS = ['bg-[#ff5f57]', 'bg-[#febc2e]', 'bg-[#28c840]'] as const;

function WindowMock({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className='flex-1 overflow-hidden rounded-[10px] bg-[#1f2023]'>
      <div className='flex h-[26px] items-center gap-1.5 bg-[#2a2c30] px-2.5'>{children}</div>
      <div className='grid gap-2 px-3 py-3.5'>
        <Bars widths={[80, 60, 70]} />
      </div>
      <div className='text-muted-foreground px-3 pb-2.5'>{name}</div>
    </div>
  );
}

export function NativeWindowsMock() {
  return (
    <div className='flex gap-2.5'>
      <WindowMock name='macOS'>
        {TRAFFIC_LIGHTS.map((color) => (
          <span key={color} className={cn('size-[9px] rounded-full', color)} />
        ))}
      </WindowMock>
      <WindowMock name='Windows'>
        <span className='text-muted-foreground ml-auto text-xs tracking-[6px]'>–□×</span>
      </WindowMock>
    </div>
  );
}
