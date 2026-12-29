import { cn } from '@/lib/utils';

const TABS = ['Needs me 5', 'Waiting on others 3', 'Snoozed 2'] as const;

type Row = {
  initials: string;
  ref: string;
  age: string;
  title: string;
  note: string;
  noteClassName?: string;
};

const BLOCKING: Row[] = [
  {
    initials: 'MB',
    ref: 'studio-api !482',
    age: '2 d',
    title: 'Rotate session tokens on password change',
    note: 'Required code owner, Marco waiting 2 d',
    noteClassName: 'text-[#ff8156]'
  },
  {
    initials: 'MB',
    ref: 'studio-api !479',
    age: '1 h',
    title: 'Rate-limit the waitlist endpoint',
    note: '2 commits since you requested changes',
    noteClassName: 'text-info'
  }
];

const TODAY: Row[] = [
  {
    initials: 'DO',
    ref: 'studio-api !476',
    age: '25 min',
    title: 'Health check timeout on cold start',
    note: 'Dana replied to your thread'
  },
  {
    initials: 'LF',
    ref: 'kobo-web #219',
    age: '5 h',
    title: 'Invoice editor: client card and property chips',
    note: 'Lena asked you to review'
  },
  {
    initials: 'TR',
    ref: 'infra !77',
    age: '3 h',
    title: 'Move R2 lifecycle rules into Terraform',
    note: 'Pipeline still running, 2 flags',
    noteClassName: 'text-warning'
  }
];

const LABEL = 'text-subtle flex justify-between px-3 pt-3 pb-1.5 text-xs';

function InboxRow({ row, selected = false }: { row: Row; selected?: boolean }) {
  return (
    <div
      className={cn('flex gap-2.5 rounded-[10px] px-3 py-2.5', selected && 'bg-[#222220] shadow-[inset_0_0_0_1px_#ffffff12]')}
    >
      <span className='grid size-6 flex-none place-items-center rounded-full bg-[#2e2e2b] text-[9px] font-semibold'>
        {row.initials}
      </span>
      <div className='min-w-0 flex-1'>
        <div className='text-muted-foreground flex font-mono text-xs leading-[18px]'>
          {row.ref}
          <span className='text-subtle ml-auto'>{row.age}</span>
        </div>
        <div className='my-0.5 truncate text-[13.5px] leading-[19px] font-medium'>{row.title}</div>
        <div className={cn('text-muted-foreground truncate text-xs', row.noteClassName)}>{row.note}</div>
      </div>
    </div>
  );
}

export function AppMockInbox() {
  return (
    <div className='min-w-0 px-2 pt-3.5 pb-4 min-[900px]:border-r min-[900px]:border-white/6'>
      <div className='px-2.5 pt-1 pb-3 text-base font-semibold'>Review requests</div>
      <div className='text-muted-foreground flex overflow-hidden px-1.5 text-[12.5px] font-medium whitespace-nowrap'>
        {TABS.map((tab, index) => (
          <span key={tab} className={cn('rounded-[9px] px-[9px] py-1.5', index === 0 && 'bg-secondary text-foreground')}>
            {tab}
          </span>
        ))}
      </div>
      <div className={LABEL}>
        Blocking someone<span>oldest first</span>
      </div>
      {BLOCKING.map((row, index) => (
        <InboxRow key={row.ref} row={row} selected={index === 0} />
      ))}
      <div className={LABEL}>Today</div>
      {TODAY.map((row) => (
        <InboxRow key={row.ref} row={row} />
      ))}
    </div>
  );
}
