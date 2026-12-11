import { cn } from '@/lib/utils';

type Props = {
  removed: string;
  added: React.ReactNode;
  as?: 'h1' | 'h2';
  line?: number;
  className?: string;
};

const ROW = 'grid grid-cols-[clamp(44px,5cqw,64px)_minmax(0,1fr)] items-baseline rounded-[10px]';
const GUTTER = 'flex justify-between pr-2.5 pl-1 font-mono text-[13px] leading-none font-normal tracking-normal opacity-90';
const TEXT = 'relative justify-self-start pt-[0.06em] pr-[0.1em] pb-[0.1em]';

export function DiffHeading({ removed, added, as: Tag = 'h2', line = 1, className }: Props) {
  return (
    <Tag className={cn('m-0 flex flex-col gap-1.5 leading-[1.08] font-semibold tracking-[-0.035em]', className)}>
      <span className={cn(ROW, 'bg-destructive/[0.06]')}>
        <span aria-hidden='true' className={cn(GUTTER, 'text-destructive')}>
          <span className='text-[#4A4945]'>{line}</span>−
        </span>
        <span className={cn(TEXT, 'text-foreground/40')}>
          <span className='relative'>
            {removed}
            <span
              aria-hidden='true'
              className='animate-strike bg-destructive absolute top-[54%] right-0 left-0 h-[max(2px,0.06em)] origin-left'
            />
          </span>
        </span>
      </span>
      <span className={cn(ROW, 'animate-rise bg-success/[0.075]')}>
        <span aria-hidden='true' className={cn(GUTTER, 'text-success')}>
          <span className='text-[#4A4945]'>{line}</span>+
        </span>
        <span className={cn(TEXT, 'text-foreground')}>
          <span className='relative'>{added}</span>
        </span>
      </span>
    </Tag>
  );
}

export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className='bg-success/20 rounded-[0.12em] px-[0.08em] box-decoration-clone'>{children}</span>;
}

type HunkProps = {
  range: string;
  label: string;
};

export function HunkChip({ range, label }: HunkProps) {
  return (
    <div className='flex flex-wrap items-center gap-2.5 font-mono text-[13px] leading-4'>
      <span className='text-info bg-info/10 rounded-md px-2 py-[3px]'>{range}</span>
      <span className='text-subtle'>{label}</span>
    </div>
  );
}
