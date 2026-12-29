import { DiffIntro, PanelBar, RuleRow, SectionShell, TextGrid } from './mock-ui';

const MATCHES = [
  {
    level: 'closely',
    name: 'Auth and sessions',
    files: ['src/auth/session.ts', 'src/auth/refresh.ts'],
    reason: 'Matched src/auth/**'
  },
  {
    level: 'closely',
    name: 'Database migrations',
    files: ['migrations/0042_add_token_version.sql'],
    reason: 'Matched **/migrations/*.sql'
  },
  {
    level: 'heads-up',
    name: 'Large change',
    files: ['147 changed lines'],
    reason: 'Over the limit of 100 lines'
  }
] as const;

const NOTES = [
  {
    title: 'Checked into the repo',
    body: 'Export your rules to a file, commit it, and your team imports the same flags.'
  },
  { title: 'Size limits too', body: 'Flag any review request that changes more lines than you set.' },
  {
    title: 'Starter rules included',
    body: 'Auth, migrations, CI config, new dependencies. Turn them on in one click.'
  }
] as const;

function Key({ children }: { children: React.ReactNode }) {
  return <span className='text-foreground'>{children}</span>;
}

function Str({ children }: { children: React.ReactNode }) {
  return <span className='text-success'>{children}</span>;
}

function Note({ children }: { children: React.ReactNode }) {
  return <span className='text-subtle'>{children}</span>;
}

function KensaYaml() {
  return (
    <div className='cut min-w-0'>
      <PanelBar className='font-mono'>studio-api/.kensa.yml</PanelBar>
      <pre className='overflow-x-auto p-5.5 font-mono text-[13px] leading-[1.75] text-[#d4d6da]'>
        <Key>flags</Key>:{'\n'}
        {'  - '}
        <Key>name</Key>: Auth and sessions {'         '}
        <Note># 1</Note>
        {'\n    '}
        <Key>paths</Key>: [<Str>&quot;src/auth/**&quot;</Str>, <Str>&quot;**/session*&quot;</Str>]{'\n    '}
        <Key>severity</Key>: review{'\n    '}
        <Key>enabled</Key>: true{'\n\n'}
        {'  - '}
        <Key>name</Key>: Database migrations{'        '}
        <Note># 2</Note>
        {'\n    '}
        <Key>paths</Key>: [<Str>&quot;**/migrations/*.sql&quot;</Str>]{'\n    '}
        <Key>severity</Key>: review{'\n\n'}
        {'  - '}
        <Key>name</Key>: Large change{'               '}
        <Note># 3</Note>
        {'\n    '}
        <Key>large</Key>: 100{'\n    '}
        <Key>severity</Key>: heads-up
      </pre>
    </div>
  );
}

export function FlagsSection() {
  return (
    <SectionShell id='flags'>
      <DiffIntro removed='Hope someone notices.' added='Rules that always notice.'>
        Flags are plain patterns you can export to a file and share. When a file matches, it goes to the top of the
        review with a one-line reason. Nothing guesses: you can always see exactly which rule fired, and why.
      </DiffIntro>
      <div className='mt-14 grid items-start gap-6 min-[900px]:grid-cols-2'>
        <KensaYaml />
        <div className='plate min-w-0'>
          <PanelBar>
            <span className='text-foreground'>!482 Rotate session tokens</span>
            <span className='text-subtle ml-auto'>3 rules matched</span>
          </PanelBar>
          {MATCHES.map((match, index) => (
            <RuleRow key={match.name} index={index + 1} {...match} />
          ))}
        </div>
      </div>
      <TextGrid items={NOTES} />
    </SectionShell>
  );
}
