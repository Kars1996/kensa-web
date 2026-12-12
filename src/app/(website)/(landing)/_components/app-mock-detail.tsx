import { FaCodeBranch, FaExternalLinkAlt, FaFlag, FaMagic, FaRegClock, FaShieldAlt } from 'react-icons/fa';

import { cn } from '@/lib/utils';

const STATS = [
  { value: '147', label: 'lines that matter' },
  { value: '~15 min', label: 'to review' },
  { value: '7 of 15', label: 'files shown' },
  { value: '2', label: 'threads open' }
] as const;

const BREAKDOWN = [
  { flex: 147, bar: '#F2F1EE', label: '147 changes' },
  { flex: 178, bar: '#5CC98A88', dot: '#5CC98A', label: '178 tests' },
  { flex: 313, bar: '#6EA8F788', dot: '#6EA8F7', label: '313 dependencies' },
  { flex: 115, bar: '#B16CEA88', dot: '#B16CEA', label: '115 generated' }
] as const;

const FLAGGED = [
  { name: 'Auth and sessions', detail: 'src/auth/**', files: '2 files', color: '#FF8156' },
  { name: 'Database migrations', detail: 'NOT NULL without DEFAULT', files: '1 file', color: '#FF8156' },
  { name: 'CI pipeline weakened', detail: 'allow_failure added', files: '1 file', color: '#FF8156' },
  { name: 'Dependency added', detail: 'jose 5.9.6', files: '1 file', color: '#F2B46B' }
] as const;

const ACTIVITY = [
  { initials: 'DO', who: 'Dana', text: 'suggested a default on the migration', age: '20 min' },
  { initials: 'MB', who: 'Marco', text: 'pushed', mono: 'c92ab70', rest: 'Tests for revoked sessions', age: '5 h' },
  { initials: 'MB', who: 'Marco', text: 'replied: “Will add the catch in ws.ts”', age: '1 d' }
] as const;

const KBD =
  'inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] bg-[#2A2A28] px-[5px] font-mono text-[11px] leading-none font-medium text-muted-foreground shadow-[0_0_0_1px_rgb(255_255_255/0.07),inset_0_-1px_0_rgb(0_0_0/0.35)]';
const GHOST = 'text-muted-foreground inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap';
const LABEL = 'text-subtle text-[11px] leading-[14px] font-medium tracking-[0.06em] uppercase';

function Status({ kind }: { kind: 'ok' | 'warn' | 'idle' }) {
  return (
    <svg viewBox='0 0 18 18' width='16' height='16' aria-hidden='true' className='flex-none'>
      {kind === 'ok' && (
        <>
          <circle cx='9' cy='9' r='8.5' fill='#5CC98A' />
          <path d='m5.4 9.2 2.2 2.2 4.3-4.6' fill='none' stroke='#0E2016' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' />
        </>
      )}
      {kind === 'warn' && (
        <>
          <circle cx='9' cy='9' r='8.5' fill='#F2B46B' />
          <path d='M9 5.2v4.4' stroke='#2B1D08' strokeWidth='1.8' strokeLinecap='round' />
          <circle cx='9' cy='12.4' r='1.1' fill='#2B1D08' />
        </>
      )}
      {kind === 'idle' && (
        <>
          <circle cx='9' cy='9' r='8.5' fill='#3A3A36' />
          <path d='M7.2 6v6l5-3z' fill='#C9C7C1' />
        </>
      )}
    </svg>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <span className='grid size-5 flex-none place-items-center rounded-full bg-[#2E2E2B] text-[8.5px] font-semibold tracking-[0.02em]'>
      {initials}
    </span>
  );
}

export function AppMockDetail() {
  return (
    <div className='flex min-w-0 flex-1 flex-col overflow-hidden'>
      <div className='flex h-12 items-center gap-2 pr-3.5 pl-6 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <span className='text-[#D9D7D1] inline-flex h-[22px] items-center gap-1.5 rounded-[7px] bg-[#1F1F1D] px-2 text-xs font-medium shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]'>
          <span className='size-1.5 rounded-full bg-[#FC6D26]' />
          GitLab
        </span>
        <span className='text-muted-foreground font-mono text-[12.5px]'>kars/studio-api !482</span>
        <span className='flex-1' />
        <span className={GHOST}>
          <FaRegClock className='size-3' />
          Snooze<span className={KBD}>S</span>
        </span>
        <span className={GHOST}>
          <FaCodeBranch className='size-3' />
          Check out<span className={KBD}>⇧C</span>
        </span>
        <span className={cn(GHOST, 'w-7 justify-center px-0')}>
          <FaExternalLinkAlt className='size-3' />
        </span>
      </div>
      <div className='flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-7 py-[22px]'>
        <div>
          <h2 className='m-0 text-2xl leading-[30px] font-semibold tracking-[-0.015em]'>
            Rotate session tokens on password change
          </h2>
          <div className='text-muted-foreground mt-2 flex items-center gap-2 text-[13px]'>
            <Avatar initials='MB' />
            <span className='text-foreground'>Marco Bellini</span>· opened 2 days ago ·
            <span className='font-mono text-xs'>feat/token-version → main</span>
          </div>
        </div>
        <div className='flex gap-3 rounded-xl bg-linear-to-r from-[#FF8156]/10 to-[#FF8156]/[0.02] px-4 py-3.5 shadow-[inset_0_0_0_1px_rgb(255_129_86/0.2)]'>
          <span className='grid pt-px text-[#FF8156]'>
            <FaShieldAlt className='size-3.5' />
          </span>
          <div className='text-sm leading-[21px]'>
            <div className='font-medium'>Merge is waiting on you</div>
            <div className='text-muted-foreground'>
              You&apos;re the required code owner for <span className='font-mono text-[12.5px]'>src/auth/</span>. Dana left a
              suggestion; Marco hasn&apos;t pushed since.
            </div>
          </div>
        </div>
        <div className='grid grid-cols-4 gap-4'>
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className='text-xl font-semibold tracking-[-0.01em] tabular-nums'>{stat.value}</div>
              <div className='text-muted-foreground text-xs leading-4'>{stat.label}</div>
            </div>
          ))}
        </div>
        <div>
          <div className='flex h-2 gap-[3px]'>
            {BREAKDOWN.map((part) => (
              <i key={part.label} className='rounded-[3px]' style={{ flex: part.flex, background: part.bar }} />
            ))}
          </div>
          <div className='text-muted-foreground mt-2 flex gap-4 text-xs leading-4'>
            {BREAKDOWN.map((part) => (
              <span key={part.label} className='inline-flex items-center gap-1.5'>
                <span className='size-1.5 rounded-full' style={{ background: 'dot' in part ? part.dot : '#F2F1EE' }} />
                {part.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className={cn(LABEL, 'mb-1')}>Flagged</div>
          {FLAGGED.map((flag) => (
            <div key={flag.name} className='flex min-h-[34px] items-center gap-2.5 text-[13.5px]'>
              <FaFlag className='size-3' style={{ color: flag.color }} />
              <span className='w-[170px] flex-none font-medium'>{flag.name}</span>
              <span className='text-muted-foreground min-w-0 flex-1 truncate font-mono text-xs'>{flag.detail}</span>
              <span className='text-muted-foreground text-xs'>{flag.files}</span>
            </div>
          ))}
        </div>
        <div>
          <div className={cn(LABEL, 'mb-2')}>Since you last looked</div>
          {ACTIVITY.map((item) => (
            <div key={item.age} className='flex min-h-8 items-start gap-2.5 text-[13.5px]'>
              <Avatar initials={item.initials} />
              <span className='text-muted-foreground flex-1'>
                <span className='text-foreground font-medium'>{item.who}</span> {item.text}
                {'mono' in item && (
                  <>
                    {' '}
                    <span className='text-foreground font-mono text-xs'>{item.mono}</span> {item.rest}
                  </>
                )}
              </span>
              <span className='text-muted-foreground text-xs'>{item.age}</span>
            </div>
          ))}
        </div>
        <div className='flex items-center gap-2.5 pt-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]'>
          <Status kind='ok' />
          <Status kind='ok' />
          <Status kind='warn' />
          <Status kind='idle' />
          <span className='text-muted-foreground text-[13px]'>
            Pipeline #18842 · security has warnings · review app not deployed
          </span>
        </div>
      </div>
      <div className='flex items-center gap-2 px-6 py-3.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]'>
        <span className='inline-flex h-8 items-center gap-2 rounded-lg bg-[#F2F0EB] px-3 text-[13px] font-medium text-[#141413] shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.4)]'>
          Start review
          <span className={cn(KBD, 'bg-[#141413]/10 text-[#141413] shadow-none')}>↵</span>
        </span>
        <span className='bg-secondary text-foreground inline-flex h-8 items-center gap-2 rounded-lg px-3 text-[13px] font-medium shadow-[0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.06)]'>
          <FaMagic className='size-3' />
          Open the guide<span className={KBD}>G</span>
        </span>
        <span className='flex-1' />
        <span className='text-muted-foreground text-xs'>Last opened by you 2 days ago</span>
      </div>
    </div>
  );
}
