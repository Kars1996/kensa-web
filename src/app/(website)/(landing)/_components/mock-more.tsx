import { FaAlignLeft, FaCheck, FaClock, FaCodeBranch, FaExpandAlt, FaFlag, FaRegEye, FaSearch, FaTimes } from 'react-icons/fa';

import { cn } from '@/lib/utils';

import { KensaMark, MiniBars, TrafficLights } from './mock-ui';

const ICON_MUTED = 'text-subtle size-[15px] flex-none';
const SOFT_BUTTON = 'inline-flex h-7 items-center justify-center rounded-lg px-2.5 text-xs font-medium';

export function SplitUnifiedMock() {
  return (
    <div className='flex w-full max-w-[300px] gap-2.5 rounded-xl bg-[#0E0E0D] p-3.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]'>
      <div className='flex flex-1 flex-col gap-[5px]'>
        <span className='h-2 w-[70%] rounded-[3px] bg-[#2A2A28]' />
        <span className='h-2 w-[90%] rounded-[3px] bg-negative/50' />
        <span className='h-2 w-[60%] rounded-[3px] bg-[#2A2A28]' />
        <span className='h-2 w-[80%] rounded-[3px] bg-[#2A2A28]' />
        <span className='h-2 w-1/2 rounded-[3px] bg-[#2A2A28]' />
      </div>
      <span className='w-px bg-white/10' />
      <div className='flex flex-1 flex-col gap-[5px]'>
        <span className='h-2 w-[70%] rounded-[3px] bg-[#2A2A28]' />
        <span className='bg-success/50 h-2 w-[85%] rounded-[3px]' />
        <span className='bg-success/50 h-2 w-[65%] rounded-[3px]' />
        <span className='h-2 w-[80%] rounded-[3px] bg-[#2A2A28]' />
        <span className='h-2 w-1/2 rounded-[3px] bg-[#2A2A28]' />
      </div>
    </div>
  );
}

export function ThreadMock() {
  return (
    <div className='flex w-full max-w-[320px] flex-col gap-2'>
      <div className='flex gap-2.5 rounded-xl bg-[#1A1A19] p-3'>
        <span className='inline-grid size-6 flex-none place-items-center rounded-full bg-[#2E2E2B] text-[10px] font-semibold tracking-[.02em]'>
          DA
        </span>
        <div className='flex min-w-0 flex-col gap-1.5'>
          <span className='text-[13px]'>
            <span className='font-medium'>Dana</span> <span className='text-subtle'>suggested</span>
          </span>
          <div className='overflow-hidden rounded-lg font-mono text-[11.5px]'>
            <div className='bg-negative/10 text-negative px-2 py-[3px]'>− if (!payload) return</div>
            <div className='bg-success/10 text-success px-2 py-[3px]'>+ if (!payload) throw new AuthError()</div>
          </div>
        </div>
      </div>
      <div className='flex justify-end gap-2'>
        <span className={cn(SOFT_BUTTON, 'bg-secondary shadow-[0_0_0_1px_var(--border),inset_0_1px_0_rgb(255_255_255/0.06)]')}>
          Reply
        </span>
        <span className={cn(SOFT_BUTTON, 'bg-foreground text-background shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.4)]')}>
          Apply
        </span>
      </div>
    </div>
  );
}

const PALETTE_ROWS = [
  { icon: FaCodeBranch, label: 'Check out feat/token-version', active: true },
  { icon: FaRegEye, label: 'Open in editor', active: false },
  { icon: FaCodeBranch, label: 'Approve !482', active: false }
] as const;

export function PaletteMock() {
  return (
    <div className='w-full max-w-[320px] overflow-hidden rounded-xl bg-[#1A1A19] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_16px_40px_rgb(0_0_0/0.4)]'>
      <div className='flex h-10 items-center gap-2 px-3 text-[13.5px] shadow-[inset_0_-1px_0_rgb(255_255_255/0.07)]'>
        <FaSearch className={ICON_MUTED} aria-hidden='true' />
        <span>
          check out
          <span className='animate-caret ml-px inline-block h-[15px] w-[1.5px] bg-foreground align-[-2px]' />
        </span>
      </div>
      {PALETTE_ROWS.map((row) => (
        <div
          key={row.label}
          className={cn('flex h-[34px] items-center gap-2.5 px-3 text-[13px]', row.active && 'bg-white/[0.06]')}
        >
          <row.icon className={ICON_MUTED} aria-hidden='true' />
          <span>{row.label}</span>
        </div>
      ))}
    </div>
  );
}

const MENU_ROWS = [
  { dot: 'bg-[#FF8156]', label: '!482 Rotate session tokens', active: true },
  { dot: 'bg-info', label: '!479 Rate-limit the waitlist', active: false },
  { dot: 'bg-success', label: '!476 Health check timeout', active: false }
] as const;

export function MenuBarMock() {
  return (
    <div className='flex w-full max-w-[320px] flex-col items-end gap-2.5'>
      <div className='flex h-7 items-center gap-3.5 rounded-lg bg-white/[0.06] px-3 text-[12.5px]'>
        <span className='inline-flex items-center gap-1 rounded-[5px] bg-white/[0.16] px-1.5 py-0.5'>
          <KensaMark className='size-3.5' strokeWidth={2.2} />
          <span className='tabular-nums'>5</span>
        </span>
        <span className='tabular-nums'>Thu 10 Dec 09:41</span>
      </div>
      <div className='w-[250px] rounded-xl bg-[#1A1A19] p-2 text-[13px] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_16px_40px_rgb(0_0_0/0.4)]'>
        {MENU_ROWS.map((row) => (
          <div
            key={row.label}
            className={cn('flex h-[30px] items-center gap-2 rounded-[7px] px-2', row.active && 'bg-white/[0.06]')}
          >
            <span className={cn('size-1.5 rounded-full', row.dot)} />
            <span className='truncate'>{row.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const JOBS = [
  { label: 'build', icon: FaCheck, color: 'text-success border-success bg-success/15' },
  { label: 'test', icon: FaCheck, color: 'text-success border-success bg-success/15' },
  { label: 'lint', icon: FaFlag, color: 'text-warning border-warning bg-warning/15' },
  { label: 'deploy', icon: FaClock, color: 'text-subtle border-subtle bg-subtle/15' }
] as const;

export function PipelineMock() {
  return (
    <div className='flex w-full max-w-[320px] items-center gap-1.5'>
      {JOBS.map((job, index) => (
        <div key={job.label} className='contents'>
          {index > 0 && <span className='mb-5 h-[1.5px] flex-[.5] bg-white/12' />}
          <div className='flex flex-1 flex-col items-center gap-2'>
            <span className={cn('grid size-[34px] place-items-center rounded-full border-[1.5px]', job.color)}>
              <job.icon className='size-[13px]' aria-hidden='true' />
            </span>
            <span className='text-subtle font-mono text-[11.5px]'>{job.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function NativeWindowsMock() {
  return (
    <div className='flex w-full max-w-[320px] gap-3'>
      <div className='flex-1 overflow-hidden rounded-[10px] bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]'>
        <div className='flex gap-1.5 p-2.5'>
          <TrafficLights />
        </div>
        <div className='flex px-2.5 pb-3'>
          <MiniBars widths={[80, 60, 70]} />
        </div>
        <div className='text-subtle px-2.5 pb-2.5 font-mono text-[11px]'>macOS</div>
      </div>
      <div className='flex-1 overflow-hidden rounded-md bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]'>
        <div className='text-subtle flex h-[26px] justify-end'>
          <span className='grid w-[26px] place-items-center'>
            <FaAlignLeft className='size-[11px]' aria-hidden='true' />
          </span>
          <span className='grid w-[26px] place-items-center'>
            <FaExpandAlt className='size-[11px]' aria-hidden='true' />
          </span>
          <span className='grid w-[26px] place-items-center'>
            <FaTimes className='size-[11px]' aria-hidden='true' />
          </span>
        </div>
        <div className='flex px-2.5 pt-2 pb-3'>
          <MiniBars widths={[80, 60, 70]} />
        </div>
        <div className='text-subtle px-2.5 pb-2.5 font-mono text-[11px]'>Windows</div>
      </div>
    </div>
  );
}
