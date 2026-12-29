import { cn } from '@/lib/utils';

import { DiffIntro, MockCard, MockGrid, MockRow, SectionShell } from './mock-ui';

const SEGMENTS = [
  { label: 'Changes', count: 147, note: 'shown, flagged first' },
  { label: 'Tests', count: 178, note: 'beside the code they test' },
  { label: 'Dependencies', count: 313, note: 'folded to one line each' },
  { label: 'Generated', count: 115, note: 'hidden until you ask' }
] as const;

const TEST_ROWS = [
  { name: 'src/auth/session.ts', stat: '+64 −18', test: false },
  { name: 'session.test.ts', stat: '+41', test: true },
  { name: 'src/auth/refresh.ts', stat: '+22 −9', test: false }
] as const;

const VERSIONS = ['v1', 'v2', 'v3, you', 'v4', 'v5'] as const;

export function NoiseSection() {
  return (
    <SectionShell id='noise'>
      <DiffIntro removed='753 lines to read.' added='147 that need you.'>
        Most of a merge request isn&apos;t the change. Kensa sorts every file into changes, tests, dependencies,
        generated code and binaries, then shows you the part that&apos;s yours to judge.
      </DiffIntro>
      <div
        role='img'
        aria-label='753 changed lines: 147 changes, 178 tests, 313 dependencies, 115 generated'
        className='cut mt-14 flex h-28 gap-1.5 rounded-3xl p-2'
      >
        {SEGMENTS.map((segment, index) => (
          <span
            key={segment.label}
            className={cn(
              'min-w-0',
              index === 0
                ? 'rounded-2xl bg-linear-to-b from-white via-[#d6d8dd] to-[#aeb1b8] shadow-[inset_0_1px_0_#fff,0_6px_14px_#000b]'
                : 'rounded-[12px] bg-[repeating-linear-gradient(90deg,#1b1c1f_0_5px,#0b0c0d_5px_9px)] shadow-[inset_0_2px_3px_#0009]'
            )}
            style={{ flex: segment.count }}
          />
        ))}
      </div>
      <div className='mt-5.5 grid gap-4.5 text-[15px] leading-[1.45] min-[620px]:grid-cols-4 min-[900px]:grid-cols-[147fr_178fr_313fr_135fr] min-[900px]:gap-1.5 min-[900px]:px-2'>
        {SEGMENTS.map((segment) => (
          <div key={segment.label}>
            <span className='text-[17px] font-semibold'>{segment.label}</span>
            <span className='text-muted-foreground ml-2 text-[17px]'>{segment.count}</span>
            <span className='text-muted-foreground block'>{segment.note}</span>
          </div>
        ))}
      </div>
      <MockGrid>
        <MockCard
          title='Lockfiles fold to one line'
          body='Two thousand lines of lockfile become the three packages that actually moved.'
        >
          <MockRow className='font-mono'>
            pnpm-lock.yaml
            <span className='text-success ml-auto'>+2,094</span>
            <span className='text-destructive'>−1,203</span>
          </MockRow>
          <div className='text-subtle px-3 py-1 font-mono'>
            jose 5.9.4 → <span className='text-foreground'>5.9.6</span>
            <br />2 transitive bumps, no new licences
          </div>
        </MockCard>
        <MockCard
          title='Tests sit with their code'
          body='A test file opens right under the file it tests, so you read them as one change.'
        >
          {TEST_ROWS.map((row) => (
            <MockRow key={row.name} className={cn('font-mono', row.test && 'ml-5.5')}>
              {row.name}
              <span className='text-subtle ml-auto'>{row.stat}</span>
            </MockRow>
          ))}
        </MockCard>
        <MockCard
          title={"Only what's new to you"}
          body='Come back to a merge request and see the files that changed since your last pass, not all of it again.'
        >
          <div className='flex flex-wrap gap-1.5 font-mono'>
            {VERSIONS.map((version) => (
              <MockRow
                key={version}
                className={cn(
                  'min-h-7 px-[9px]',
                  version === 'v5' && 'bg-linear-to-b from-white to-[#b9bcc3] text-[#141517]',
                  version !== 'v5' && version !== 'v3, you' && 'text-subtle'
                )}
              >
                {version}
              </MockRow>
            ))}
          </div>
          <div className='text-subtle mt-2.5 text-[15px]'>
            <span className='text-foreground font-semibold'>4 files</span> changed since you reviewed v3
          </div>
        </MockCard>
      </MockGrid>
    </SectionShell>
  );
}
