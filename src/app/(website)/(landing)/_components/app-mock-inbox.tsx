import {
  FaAt,
  FaEllipsisH,
  FaFlag,
  FaColumns,
  FaRegClock,
  FaRegCommentAlt,
  FaShieldAlt,
  FaBars
} from 'react-icons/fa';

import { cn } from '@/lib/utils';

const TABS = [
  { label: 'Needs me', count: 5, active: true },
  { label: 'Waiting on others', count: 3 },
  { label: 'Snoozed', count: 2 }
] as const;

type Row = {
  initials: string;
  host: 'GL' | 'GH';
  ref: string;
  age: string;
  title: string;
  note: string;
  noteColor: string;
  noteIcon: React.ComponentType<{ className?: string }>;
  flags?: number;
  selected?: boolean;
  unread?: boolean;
  dim?: boolean;
};

const BLOCKING: Row[] = [
  {
    initials: 'MB',
    host: 'GL',
    ref: 'studio-api !482',
    age: '2 d',
    title: 'Rotate session tokens on password change',
    note: 'Required code owner · Marco waiting 2 d',
    noteColor: '#FF8156',
    noteIcon: FaShieldAlt,
    flags: 5,
    selected: true,
    unread: true
  },
  {
    initials: 'MB',
    host: 'GL',
    ref: 'studio-api !479',
    age: '1 h',
    title: 'Rate-limit the waitlist endpoint',
    note: '2 commits since you requested changes',
    noteColor: '#6EA8F7',
    noteIcon: FaEllipsisH,
    flags: 1,
    unread: true
  }
];

const TODAY: Row[] = [
  {
    initials: 'DO',
    host: 'GL',
    ref: 'studio-api !476',
    age: '25 min',
    title: 'Health check timeout on cold start',
    note: 'Dana replied to your thread',
    noteColor: '#B16CEA',
    noteIcon: FaRegCommentAlt,
    unread: true
  },
  {
    initials: 'LF',
    host: 'GH',
    ref: 'kobo-web #219',
    age: '5 h',
    title: 'Invoice editor: client card and property chips',
    note: 'Lena asked you to review',
    noteColor: '#A8A6A0',
    noteIcon: FaAt,
    unread: true
  },
  {
    initials: 'TR',
    host: 'GL',
    ref: 'infra !77',
    age: '3 h',
    title: 'Move R2 lifecycle rules into Terraform',
    note: 'Pipeline still running · 2 flags',
    noteColor: '#F2B46B',
    noteIcon: FaEllipsisH,
    flags: 2,
    dim: true
  }
];

function GroupLabel({ label, count, aside }: { label: string; count: number; aside?: string }) {
  return (
    <div className='text-subtle flex items-center gap-2 px-3 pt-3 pb-1 text-[11px] leading-[14px] font-medium tracking-[0.06em] uppercase'>
      <span>{label}</span>
      <span className='tabular-nums'>{count}</span>
      <span className='flex-1' />
      {aside && <span className='font-normal tracking-normal normal-case'>{aside}</span>}
    </div>
  );
}

function InboxRow({ row }: { row: Row }) {
  const Icon = row.noteIcon;
  return (
    <div
      className={cn(
        'relative flex gap-2.5 rounded-[10px] py-2.5 pr-3 pl-3.5',
        row.selected && 'bg-[#222220] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)]'
      )}
    >
      {row.unread && <span className='absolute top-4 left-1 size-[5px] rounded-full bg-[#6EA8F7]' />}
      <span className='grid size-6 flex-none place-items-center rounded-full bg-[#2E2E2B] text-[10px] font-semibold tracking-[0.02em]'>
        {row.initials}
      </span>
      <div className='min-w-0 flex-1'>
        <div className='flex items-center gap-1.5'>
          <span className='text-muted-foreground inline-flex items-center gap-[5px] font-mono text-[11px]'>
            <span className='size-1.5 rounded-full' style={{ background: row.host === 'GL' ? '#FC6D26' : '#E4E2DC' }} />
            {row.host}
          </span>
          <span className='text-subtle font-mono text-[11.5px] leading-4'>{row.ref}</span>
          <span className='flex-1' />
          {row.flags && (
            <span className='inline-flex h-[18px] items-center gap-1.5 rounded-md bg-[#FF8156]/12 px-1.5 text-[11px] font-medium text-[#FF8156]'>
              <FaFlag className='size-2.5' />
              {row.flags}
            </span>
          )}
          <span className='text-muted-foreground text-[11.5px] leading-4'>{row.age}</span>
        </div>
        <div
          className={cn(
            'mt-[3px] truncate text-[13.5px]',
            row.dim ? 'text-muted-foreground font-normal' : 'text-foreground font-medium'
          )}
        >
          {row.title}
        </div>
        <div className='mt-[3px] flex items-center gap-1.5 text-xs' style={{ color: row.noteColor }}>
          <Icon className='size-3 flex-none' />
          <span className='truncate'>{row.note}</span>
        </div>
      </div>
    </div>
  );
}

export function AppMockInbox() {
  return (
    <div className='flex w-[400px] flex-none flex-col shadow-[inset_-1px_0_0_rgb(255_255_255/0.06)]'>
      <div className='px-3.5 pt-4 pb-2.5'>
        <div className='flex items-center gap-2'>
          <h1 className='m-0 text-lg font-semibold'>Review requests</h1>
          <span className='text-subtle tabular-nums'>5</span>
          <span className='flex-1' />
          <span className='bg-well inline-flex gap-0.5 rounded-[10px] p-[3px] shadow-[0_0_0_1px_rgb(255_255_255/0.07)]'>
            <span className='inline-flex h-[26px] items-center rounded-[7px] bg-secondary px-3 text-foreground shadow-[0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.06)]'>
              <FaColumns className='size-3' />
            </span>
            <span className='text-muted-foreground inline-flex h-[26px] items-center rounded-[7px] px-3'>
              <FaBars className='size-3' />
            </span>
          </span>
        </div>
        <div className='mt-3 flex gap-1'>
          {TABS.map((tab) => (
            <span
              key={tab.label}
              className={cn(
                'inline-flex h-[30px] items-center gap-[7px] rounded-[9px] px-3 text-[13.5px] font-medium',
                'active' in tab
                  ? 'bg-secondary text-foreground shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]'
                  : 'text-muted-foreground'
              )}
            >
              {tab.label}
              <span className='text-subtle text-xs tabular-nums'>{tab.count}</span>
            </span>
          ))}
        </div>
      </div>
      <div className='min-h-0 flex-1 overflow-hidden px-2'>
        <GroupLabel label='Blocking someone' count={2} aside='oldest first' />
        {BLOCKING.map((row) => (
          <InboxRow key={row.ref} row={row} />
        ))}
        <GroupLabel label='Today' count={3} />
        {TODAY.map((row) => (
          <InboxRow key={row.ref} row={row} />
        ))}
        <div className='text-muted-foreground mx-1 my-2.5 flex items-center gap-2 rounded-[10px] bg-[#161615] px-3 py-2.5 text-xs shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]'>
          <FaRegClock className='size-3' />
          2 snoozed until tomorrow 09:00
          <span className='flex-1' />
          <span className='text-muted-foreground'>Show</span>
        </div>
      </div>
    </div>
  );
}
