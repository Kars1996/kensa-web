import { FaCodeBranch, FaRegEye } from 'react-icons/fa';

import { Highlight } from '@/components/global/diff-heading';

import { DiffIntro, KensaMark, LevelChip, SectionShell, TrafficLights } from './mock-ui';

const FLAGGED_COMMITS = [
  { level: 'closely', file: 'migrations/0042_add_token_version.sql', reason: 'NOT NULL without DEFAULT' },
  { level: 'closely', file: 'src/auth/session.ts', reason: 'Auth and sessions' },
  { level: 'heads-up', file: 'package.json', reason: 'Dependency bumped: jose' }
] as const;

const COMMITS = [
  { hash: 'e91b3f0', message: 'Rotate session tokens on password change' },
  { hash: '7c2d1aa', message: 'Add token_version column' },
  { hash: '3f8b0e4', message: 'Bump jose to 5.9.6' }
] as const;

const SOFT_BUTTON =
  'inline-flex h-7 items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap';

function TerminalBlock() {
  return (
    <div className='overflow-hidden rounded-2xl bg-[#0B0B0A] shadow-[0_0_0_1px_rgb(255_255_255/0.09),0_30px_80px_rgb(0_0_0/0.5)]'>
      <div className='flex h-10 items-center gap-2 px-3.5 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <TrafficLights />
        <span className='text-subtle mr-[52px] flex-1 text-center font-mono text-xs'>~/code/studio-api</span>
      </div>
      <pre className='overflow-x-auto px-[22px] py-5 font-mono text-[13.5px] leading-[1.8] whitespace-pre text-[#D9D7D1]'>
        <span className='text-success'>$</span> git log --oneline origin/main..HEAD{'\n'}
        {COMMITS.map((commit) => (
          <span key={commit.hash}>
            <span className='text-warning'>{commit.hash}</span> {commit.message}
            {'\n'}
          </span>
        ))}
        <span className='text-success'>$</span>{' '}
        <span className='animate-caret inline-block h-[18px] w-[9px] bg-[#D9D7D1] align-[-3px]' />
      </pre>
    </div>
  );
}

function UnpushedPanel() {
  return (
    <div className='overflow-hidden rounded-2xl bg-[#121211] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_30px_80px_rgb(0_0_0/0.55)]'>
      <div className='flex items-center gap-2.5 px-[18px] py-3.5 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <span className='grid size-5 flex-none place-items-center rounded-[4.5px] bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'>
          <KensaMark className='size-3' strokeWidth={2.1} />
        </span>
        <span className='font-medium'>studio-api</span>
        <span className='bg-warning/12 text-warning inline-flex h-[22px] items-center rounded-md px-2 text-xs font-medium whitespace-nowrap'>
          3 unpushed
        </span>
        <span className='flex-1' />
        <span className='text-subtle font-mono text-xs @max-[640px]:hidden'>feat/token-version</span>
      </div>
      <div className='flex flex-col'>
        {FLAGGED_COMMITS.map((row) => (
          <div
            key={row.file}
            className='flex flex-wrap items-center gap-2.5 px-[18px] py-3.5 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'
          >
            <LevelChip level={row.level} />
            <span className='font-mono text-[12.5px]'>{row.file}</span>
            <span className='flex-1' />
            <span className='text-subtle text-[13px]'>{row.reason}</span>
          </div>
        ))}
      </div>
      <div className='flex flex-wrap gap-2 px-[18px] py-3.5'>
        <span
          className={`${SOFT_BUTTON} bg-secondary text-foreground shadow-[0_0_0_1px_var(--border),inset_0_1px_0_rgb(255_255_255/0.06)]`}
        >
          <FaRegEye className='size-[15px]' aria-hidden='true' />
          Review 3 commits
        </span>
        <span className='flex-1' />
        <span className={`${SOFT_BUTTON} bg-foreground text-background shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.4)]`}>
          <FaCodeBranch className='size-[15px]' aria-hidden='true' />
          Push and open merge request
        </span>
      </div>
    </div>
  );
}

export function LocalSection() {
  return (
    <SectionShell id='local'>
      <DiffIntro
        marker='@@ origin/main..HEAD @@'
        label='your branch'
        removed='Push and hope.'
        added={
          <>
            Review it <Highlight>before</Highlight> it leaves.
          </>
        }
      >
        Kensa reads your local clones. Commits you haven&apos;t pushed get the same flags, the same folding and the
        same diff view, so you catch the migration you forgot before your teammates do.
      </DiffIntro>
      <div className='mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-5'>
        <TerminalBlock />
        <UnpushedPanel />
      </div>
    </SectionShell>
  );
}
