import { FaAt, FaBars, FaCodeBranch, FaFlag, FaInbox, FaRegClock, FaRegEye, FaShieldAlt } from 'react-icons/fa';

import { cn } from '@/lib/utils';

const TOP_ITEMS = [
  { label: 'Review requests', count: 5, icon: FaInbox, active: true },
  { label: 'Reviewing', count: 2, icon: FaRegEye },
  { label: 'My merge requests', count: 2, icon: FaCodeBranch },
  { label: 'Mentions', count: 1, icon: FaAt },
  { label: 'Flagged for me', count: 5, icon: FaFlag }
] as const;

const REPOS = [
  { label: 'kars/studio-api', count: 4, color: '#fc6d26' },
  { label: 'kars/kobo-web', count: 1, color: '#e4e2dc' },
  { label: 'kars/infra', color: '#fc6d26' },
  { label: 'kars/design-tokens', color: '#fc6d26' }
] as const;

const VIEWS = [
  { label: 'Waiting over 2 days', icon: FaRegClock },
  { label: 'Big changes', icon: FaBars },
  { label: 'Touches auth', icon: FaShieldAlt }
] as const;

const LABEL = 'text-subtle px-3 pt-3 pb-1.5 text-xs';

type ItemProps = {
  marker: React.ReactNode;
  label: string;
  count?: number;
  active?: boolean;
};

function Item({ marker, label, count, active = false }: ItemProps) {
  return (
    <div
      className={cn(
        'text-muted-foreground flex h-8 items-center gap-2.5 rounded-[8px] px-2.5 whitespace-nowrap',
        active && 'text-foreground bg-[#222220] font-medium'
      )}
    >
      <span className='grid w-3 flex-none place-items-center'>{marker}</span>
      {label}
      <span className='text-subtle ml-auto text-xs font-normal'>{count}</span>
    </div>
  );
}

export function AppMockSidebar() {
  return (
    <div className='bg-[#0f0f0e] px-2 py-3.5 max-[1179px]:hidden'>
      {TOP_ITEMS.map(({ icon: Icon, ...item }) => (
        <Item key={item.label} marker={<Icon className='size-3' />} {...item} />
      ))}
      <div className={LABEL}>Repositories</div>
      {REPOS.map(({ color, ...repo }) => (
        <Item key={repo.label} marker={<span className='size-1.5 rounded-full' style={{ background: color }} />} {...repo} />
      ))}
      <div className={LABEL}>Views</div>
      {VIEWS.map(({ icon: Icon, label }) => (
        <Item key={label} marker={<Icon className='size-3' />} label={label} />
      ))}
    </div>
  );
}
