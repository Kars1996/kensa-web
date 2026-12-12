import { FaChevronRight, FaRegEye } from 'react-icons/fa';

import { DiffHeading, Highlight, HunkChip } from '@/components/global/diff-heading';
import { cn } from '@/lib/utils';

const SEGMENTS = [
  {
    label: 'Changes',
    count: 147,
    note: 'shown, flagged first',
    dot: 'bg-[#F2F1EE]',
    bar: 'bg-[#F2F1EE] shadow-[inset_0_0_0_1px_#F2F1EE]'
  },
  {
    label: 'Tests',
    count: 178,
    note: 'beside the code they test',
    dot: 'bg-[#5CC98A]',
    bar: 'bg-[repeating-linear-gradient(135deg,#5CC98A33_0_6px,#5CC98A14_6px_12px)] shadow-[inset_0_0_0_1px_#5CC98A55]'
  },
  {
    label: 'Dependencies',
    count: 313,
    note: 'folded to one line each',
    dot: 'bg-[#6EA8F7]',
    bar: 'bg-[repeating-linear-gradient(135deg,#6EA8F733_0_6px,#6EA8F714_6px_12px)] shadow-[inset_0_0_0_1px_#6EA8F755]'
  },
  {
    label: 'Generated',
    count: 115,
    note: 'hidden until you ask',
    dot: 'bg-[#B98CF5]',
    bar: 'bg-[repeating-linear-gradient(135deg,#B98CF533_0_6px,#B98CF514_6px_12px)] shadow-[inset_0_0_0_1px_#B98CF555]'
  }
] as const;

const TEST_ROWS = [
  { name: 'src/auth/session.ts', stat: '+64 −18', test: false },
  { name: 'session.test.ts', stat: '+41', test: true },
  { name: 'src/auth/refresh.ts', stat: '+22 −9', test: false }
] as const;

const VERSIONS = ['v1', 'v2', 'v3 · you', 'v4', 'v5'] as const;

const CARD = 'flex flex-col gap-[18px] rounded-[18px] bg-well p-[22px] shadow-[0_0_0_1px_rgb(255_255_255/0.07)]';
const MOCK = 'flex min-h-[132px] flex-col justify-center';

function CardText({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className='flex flex-col gap-1.5'>
      <h3 className='m-0 text-[17px] font-semibold tracking-[-0.01em]'>{title}</h3>
      <p className='text-muted-foreground m-0 text-[14.5px] leading-[1.55]'>{children}</p>
    </div>
  );
}

function VersionChip({ label }: { label: string }) {
  const you = label.endsWith('you');
  const latest = label === 'v5';
  return (
    <span
      className={cn(
        'rounded-[7px] px-[9px] py-1',
        you && 'bg-secondary text-foreground shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]',
        latest && 'bg-[#F2F1EE] text-[#0C0C0B]',
        !you && !latest && 'text-subtle bg-[#1A1A19]'
      )}
    >
      {label}
    </span>
  );
}

export function NoiseSection() {
  return (
    <section id='noise' className='@container relative py-[clamp(96px,12cqw,160px)]'>
      <div className='mx-auto max-w-[1200px] px-[clamp(20px,4cqw,48px)]'>
        <div className='flex flex-col gap-[26px]'>
          <HunkChip range='@@ −753 +147 @@' label='the noise' />
          <DiffHeading
            line={12}
            removed='753 lines to read.'
            added={
              <>
                <Highlight>147</Highlight> that need you.
              </>
            }
            className='text-[clamp(32px,4.6cqw,64px)]'
          />
          <p className='text-muted-foreground m-0 max-w-[620px] text-lg leading-[1.6]'>
            Most of a merge request isn&apos;t the change. Kensa sorts every file into changes, tests, dependencies,
            generated code and binaries, then shows you the part that&apos;s yours to judge.
          </p>
        </div>
        <div className='mt-14'>
          <div
            role='img'
            aria-label='753 changed lines: 147 changes, 178 tests, 313 dependencies, 115 generated'
            className='flex h-16 gap-1'
          >
            {SEGMENTS.map((s) => (
              <span key={s.label} className={cn('min-w-0 rounded-[10px]', s.bar)} style={{ flex: `${s.count} 1 0` }} />
            ))}
          </div>
          <div className='mt-3.5 flex gap-1 @max-[640px]:grid @max-[640px]:grid-cols-2 @max-[640px]:gap-3.5'>
            {SEGMENTS.map((s) => (
              <div key={s.label} className='flex min-w-0 flex-col gap-1' style={{ flex: `${s.count} 1 0` }}>
                <span className='flex items-center gap-2 text-sm font-medium whitespace-nowrap'>
                  <span className={cn('size-2 rounded-[3px]', s.dot)} />
                  {s.label}
                  <span className='text-subtle font-mono font-normal'>{s.count}</span>
                </span>
                <span className='text-subtle text-[13px] leading-[1.4] @max-[640px]:hidden'>{s.note}</span>
              </div>
            ))}
          </div>
        </div>
        <div className='mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4'>
          <div className={CARD}>
            <div className={MOCK}>
              <div className='flex flex-col gap-2 font-mono text-[12.5px]'>
                <div className='flex h-10 items-center gap-2.5 rounded-[10px] bg-[#1A1A19] px-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]'>
                  <FaChevronRight className='text-subtle size-3 flex-none' />
                  <span>pnpm-lock.yaml</span>
                  <span className='flex-1' />
                  <span className='text-success'>+2,094</span>
                  <span className='text-destructive'>−1,203</span>
                </div>
                <div className='text-subtle pl-9 leading-[1.7]'>
                  jose <span className='text-destructive'>5.9.4</span> → <span className='text-success'>5.9.6</span>
                  <br />2 transitive bumps · no new licences
                </div>
              </div>
            </div>
            <CardText title='Lockfiles fold to one line'>
              Two thousand lines of lockfile become the three packages that actually moved.
            </CardText>
          </div>
          <div className={CARD}>
            <div className={MOCK}>
              <div className='flex flex-col gap-1.5 font-mono text-[12.5px]'>
                {TEST_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className={cn(
                      'flex h-[34px] items-center gap-2.5 rounded-[9px] px-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]',
                      row.test ? 'bg-[#151514]' : 'bg-[#1A1A19]'
                    )}
                  >
                    <span className={cn('size-[7px] rounded-xs', row.test ? 'bg-success' : 'bg-[#F2F1EE]')} />
                    <span className={cn(row.test && 'pl-[18px]')}>{row.name}</span>
                    <span className='flex-1' />
                    <span className='text-subtle'>{row.stat}</span>
                  </div>
                ))}
              </div>
            </div>
            <CardText title='Tests sit with their code'>
              A test file opens right under the file it tests, so you read them as one change.
            </CardText>
          </div>
          <div className={CARD}>
            <div className={MOCK}>
              <div className='flex flex-col gap-3'>
                <div className='flex items-center gap-1.5 font-mono text-xs'>
                  {VERSIONS.map((label) => (
                    <VersionChip key={label} label={label} />
                  ))}
                </div>
                <div className='bg-info/8 flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-[13.5px] shadow-[inset_0_0_0_1px_rgb(110_168_247/0.2)]'>
                  <FaRegEye className='text-info size-4 flex-none' />
                  <span>
                    <span className='font-medium'>4 files</span> changed since you reviewed v3
                  </span>
                </div>
              </div>
            </div>
            <CardText title='Only what&apos;s new to you'>
              Come back to a merge request and see the files that changed since your last pass, not all of it again.
            </CardText>
          </div>
        </div>
      </div>
    </section>
  );
}
