import { FaMagic, FaRegFileAlt, FaShieldAlt } from 'react-icons/fa';

import { Highlight } from '@/components/global/diff-heading';

import { DiffIntro, LevelChip, SectionShell } from './mock-ui';

const MATCHES = [
  {
    index: 1,
    level: 'closely',
    name: 'Auth and sessions',
    files: ['src/auth/session.ts', 'src/auth/refresh.ts'],
    reason: 'Matched src/auth/**'
  },
  {
    index: 2,
    level: 'closely',
    name: 'Database migrations',
    files: ['migrations/0042_add_token_version.sql'],
    reason: 'Matched **/migrations/*.sql'
  },
  {
    index: 3,
    level: 'heads-up',
    name: 'Large change',
    files: ['147 changed lines'],
    reason: 'Over the limit of 100 lines'
  }
] as const;

const NOTES = [
  {
    icon: FaRegFileAlt,
    title: 'Checked into the repo',
    body: 'Export your rules to a file, commit it, and your team imports the same flags.'
  },
  {
    icon: FaShieldAlt,
    title: 'Size limits too',
    body: 'Flag any review request that changes more lines than you set.'
  },
  {
    icon: FaMagic,
    title: 'Starter rules included',
    body: 'Auth, migrations, CI config, new dependencies. Turn them on in one click.'
  }
] as const;

function Key({ children }: { children: React.ReactNode }) {
  return <span className='text-[#D6A6F5]'>{children}</span>;
}

function Str({ children }: { children: React.ReactNode }) {
  return <span className='text-warning'>{children}</span>;
}

function Note({ children }: { children: React.ReactNode }) {
  return <span className='text-[#6F6D68]'>{children}</span>;
}

function KensaYamlWindow() {
  return (
    <div className='overflow-hidden rounded-[18px] bg-[#0E0E0D] shadow-[0_0_0_1px_rgb(255_255_255/0.08)]'>
      <div className='text-subtle flex h-11 items-center gap-2.5 px-[18px] font-mono text-[12.5px] shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <FaRegFileAlt className='size-[15px] flex-none' aria-hidden='true' />
        studio-api/.kensa.yml
        <span className='flex-1' />
        <span>export and import</span>
      </div>
      <div className='px-[22px] py-5'>
        <pre className='overflow-x-auto font-mono text-[13.5px] leading-[1.75] whitespace-pre text-[#D9D7D1]'>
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
          <Key>name</Key>: Large change{'                '}<Note># 3</Note>
          {'\n    '}
          <Key>large</Key>: 100
          {'\n    '}
          <Key>severity</Key>: heads-up
        </pre>
      </div>
    </div>
  );
}

function MatchedRulesPanel() {
  return (
    <div className='overflow-hidden rounded-[18px] bg-[#121211] shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_30px_80px_rgb(0_0_0/0.4)]'>
      <div className='flex h-11 items-center gap-2.5 px-[18px] text-[13px] shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <span className='font-medium'>!482 Rotate session tokens</span>
        <span className='flex-1' />
        <span className='text-subtle font-mono'>3 rules matched</span>
      </div>
      {MATCHES.map((match) => (
        <div
          key={match.index}
          className='flex gap-3.5 px-[18px] py-4 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'
        >
          <span
            className={`inline-grid size-[22px] flex-none place-items-center rounded-full font-mono text-[11.5px] text-[#0C0C0B] ${
              match.level === 'closely' ? 'bg-[#FF8156]' : 'bg-warning'
            }`}
          >
            {match.index}
          </span>
          <div className='flex min-w-0 flex-1 flex-col gap-2'>
            <div className='flex flex-wrap items-center gap-2.5'>
              <LevelChip level={match.level} />
              <span className='text-[15px] font-medium'>{match.name}</span>
            </div>
            {match.files.map((file) => (
              <span key={file} className='truncate font-mono text-[12.5px] text-[#D9D7D1]'>
                {file}
              </span>
            ))}
            <span className='text-subtle text-[13px]'>{match.reason}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FlagsSection() {
  return (
    <SectionShell id='flags'>
      <DiffIntro
        marker='@@ +flags @@'
        label='.kensa.yml'
        removed='Hope someone notices.'
        added={
          <>
            Rules that <Highlight>always</Highlight> notice.
          </>
        }
      >
        Flags are plain patterns you can export to a file and share. When a file matches, it goes to the top of the review with a
        one-line reason. Nothing guesses: you can always see exactly which rule fired, and why.
      </DiffIntro>
      <div className='mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-start gap-5'>
        <KensaYamlWindow />
        <MatchedRulesPanel />
      </div>
      <div className='mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4'>
        {NOTES.map((note) => (
          <div key={note.title} className='flex items-start gap-3'>
            <span className='grid size-[34px] flex-none place-items-center rounded-[10px] bg-[#1A1A19] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]'>
              <note.icon className='size-[17px]' aria-hidden='true' />
            </span>
            <div className='flex flex-col gap-[3px]'>
              <span className='text-[15px] font-medium'>{note.title}</span>
              <span className='text-muted-foreground text-sm leading-normal'>{note.body}</span>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
