import {
  FaAt,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaCodeBranch,
  FaColumns,
  FaFlag,
  FaInbox,
  FaLayerGroup,
  FaRegClock,
  FaRegEye,
  FaSearch,
  FaShieldAlt
} from 'react-icons/fa';

import { cn } from '@/lib/utils';

const TOP_ITEMS = [
  { label: 'Review requests', count: 5, icon: FaInbox, active: true },
  { label: 'Reviewing', count: 2, icon: FaRegEye },
  { label: 'My merge requests', count: 2, icon: FaCodeBranch },
  { label: 'Mentions', count: 1, icon: FaAt },
  { label: 'Flagged for me', count: 5, icon: FaFlag }
] as const;

const REPOS = [
  { label: 'kars/studio-api', count: 4, color: '#FC6D26' },
  { label: 'kars/kobo-web', count: 1, color: '#E4E2DC' },
  { label: 'kars/infra', color: '#FC6D26' },
  { label: 'kars/design-tokens', color: '#FC6D26' }
] as const;

const VIEWS = [
  { label: 'Waiting over 2 days', icon: FaRegClock },
  { label: 'Big changes', icon: FaLayerGroup },
  { label: 'Touches auth', icon: FaShieldAlt }
] as const;

const ITEM = 'flex h-8 w-full items-center gap-2.5 overflow-hidden rounded-lg px-2.5 text-[13px] whitespace-nowrap text-muted-foreground';
const COUNT = 'ml-auto text-xs tabular-nums text-subtle';
const LABEL =
  'mt-2.5 flex h-7 w-full items-center gap-1.5 px-2.5 text-[11px] font-medium tracking-[0.06em] text-subtle uppercase';

export function AppMockSidebar() {
  return (
    <nav aria-label='Kensa' className='flex h-full w-[232px] flex-none flex-col gap-0.5 p-2'>
      <div className='flex h-[30px] items-center gap-2 pr-0.5 pl-2'>
        <span className='size-3 flex-none rounded-full bg-[#FF5F57] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.25)]' />
        <span className='size-3 flex-none rounded-full bg-[#FEBC2E] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.25)]' />
        <span className='size-3 flex-none rounded-full bg-[#28C840] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.25)]' />
        <span className='flex-1' />
        {[FaSearch, FaColumns, FaChevronLeft, FaChevronRight].map((Icon, i) => (
          <span key={i} className={cn('text-subtle grid size-[26px] place-items-center', i === 3 && 'opacity-50')}>
            <Icon className='size-3' />
          </span>
        ))}
      </div>
      <div className='h-1.5' />
      {TOP_ITEMS.map((item) => {
        const active = 'active' in item;
        return (
          <div
            key={item.label}
            className={cn(
              ITEM,
              active && 'bg-[#222220] font-medium text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.045)]'
            )}
          >
            <item.icon className={cn('size-3.5 flex-none', active ? 'text-foreground' : 'text-muted-foreground')} />
            <span>{item.label}</span>
            <span className={cn(COUNT, active && 'text-muted-foreground')}>{item.count}</span>
          </div>
        );
      })}
      <div className={LABEL}>
        Repositories <FaChevronDown className='text-subtle size-2.5' />
      </div>
      {REPOS.map((repo) => (
        <div key={repo.label} className={ITEM}>
          <span className='grid w-[18px] place-items-center'>
            <span className='size-1.5 rounded-full' style={{ background: repo.color }} />
          </span>
          <span>{repo.label}</span>
          {'count' in repo && <span className={COUNT}>{repo.count}</span>}
        </div>
      ))}
      <div className={LABEL}>
        Views <FaChevronDown className='text-subtle size-2.5' />
      </div>
      {VIEWS.map((view) => (
        <div key={view.label} className={ITEM}>
          <view.icon className='size-3.5 flex-none' />
          <span>{view.label}</span>
        </div>
      ))}
      <div className='mt-auto flex flex-col gap-1.5'>
        <div className='text-muted-foreground flex h-8 items-center gap-2 rounded-lg bg-[#141413] px-2.5 text-xs whitespace-nowrap shadow-[0_0_0_1px_rgb(255_255_255/0.05)]'>
          <span className='bg-success size-1.5 rounded-full' />
          GitLab, GitHub · synced 1 min ago
        </div>
      </div>
    </nav>
  );
}
