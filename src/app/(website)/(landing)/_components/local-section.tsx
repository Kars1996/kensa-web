import { DiffIntro, PanelBar, RuleRow, SectionShell } from './mock-ui';

const FLAGGED_COMMITS = [
  {
    level: 'closely',
    name: 'NOT NULL without DEFAULT',
    files: ['migrations/0042_add_token_version.sql'],
    reason: 'Review closely'
  },
  { level: 'closely', name: 'Auth and sessions', files: ['src/auth/session.ts'], reason: 'Review closely' },
  { level: 'heads-up', name: 'Dependency bumped: jose', files: ['package.json'], reason: 'Heads-up' }
] as const;

const COMMITS = [
  { hash: 'e91b3f0', message: 'Rotate session tokens on password change' },
  { hash: '7c2d1aa', message: 'Add token_version column' },
  { hash: '3f8b0e4', message: 'Bump jose to 5.9.6' }
] as const;

const MOCK_BUTTON = 'inline-flex h-[38px] items-center rounded-[10px] px-3.5 text-sm font-semibold';

function Terminal() {
  return (
    <div className='cut min-w-0'>
      <PanelBar className='font-mono'>~/code/studio-api</PanelBar>
      <pre className='overflow-x-auto p-5.5 font-mono text-[13px] leading-[1.75] text-[#d4d6da]'>
        <span className='text-subtle'>$</span> git log --oneline origin/main..HEAD{'\n'}
        {COMMITS.map((commit) => (
          <span key={commit.hash}>
            <span className='text-destructive'>{commit.hash}</span> {commit.message}
            {'\n'}
          </span>
        ))}
        <span className='text-subtle'>$</span>{' '}
        <span className='animate-caret inline-block h-4 w-2 bg-[#d4d6da] align-[-3px]' />
      </pre>
    </div>
  );
}

function UnpushedPanel() {
  return (
    <div className='plate min-w-0'>
      <PanelBar>
        <span className='text-foreground'>studio-api</span>3 unpushed
        <span className='text-subtle ml-auto font-mono text-[13px]'>feat/token-version</span>
      </PanelBar>
      {FLAGGED_COMMITS.map((commit, index) => (
        <RuleRow key={commit.name} index={index + 1} {...commit} />
      ))}
      <div className='flex flex-wrap gap-2.5 px-5 py-4'>
        <span className={`metal-dark ${MOCK_BUTTON}`}>Review 3 commits</span>
        <span className={`metal ${MOCK_BUTTON}`}>Push and open merge request</span>
      </div>
    </div>
  );
}

export function LocalSection() {
  return (
    <SectionShell id='local'>
      <DiffIntro removed='Push and hope.' added='Review it before it leaves.'>
        Kensa reads your local clones. Commits you haven&apos;t pushed get the same flags, the same folding and the same
        diff view, so you catch the migration you forgot before your teammates do.
      </DiffIntro>
      <div className='mt-14 grid items-start gap-6 min-[900px]:grid-cols-2'>
        <Terminal />
        <UnpushedPanel />
      </div>
    </SectionShell>
  );
}
