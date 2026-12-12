import { DiffHeading } from '@/components/global/diff-heading';
import { cn } from '@/lib/utils';

type SectionShellProps = {
  id: string;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
};

export function SectionShell({ id, className, innerClassName, children }: SectionShellProps) {
  return (
    <section id={id} className={cn('@container relative', className)}>
      <div
        className={cn(
          'mx-auto max-w-[1200px] px-[clamp(20px,4cqw,48px)] py-[clamp(96px,12cqw,160px)]',
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className='text-subtle font-mono text-[12.5px] tracking-[.04em] uppercase'>{children}</span>;
}

export function HunkChip({ marker, label }: { marker: string; label: string }) {
  return (
    <div className='flex flex-wrap items-center gap-2.5 font-mono text-[13px]'>
      <span className='bg-info/10 text-info rounded-md px-2 py-[3px]'>{marker}</span>
      <span className='text-subtle'>{label}</span>
    </div>
  );
}

type DiffIntroProps = {
  marker: string;
  label: string;
  removed: string;
  added: React.ReactNode;
  children: React.ReactNode;
};

export function DiffIntro({ marker, label, removed, added, children }: DiffIntroProps) {
  return (
    <div className='flex flex-col gap-[26px]'>
      <HunkChip marker={marker} label={label} />
      <DiffHeading
        removed={removed}
        added={added}
        className='flex flex-col gap-1.5 text-[clamp(32px,4.6cqw,64px)] leading-[1.08]'
      />
      <p className='text-muted-foreground max-w-[620px] text-lg leading-[1.6]'>{children}</p>
    </div>
  );
}

const LEVEL_STYLES = {
  closely: 'bg-[color-mix(in_srgb,#FF8156_13%,transparent)] text-[#FF8156]',
  'heads-up': 'bg-[color-mix(in_srgb,#F2B46B_13%,transparent)] text-warning'
} as const;

export function LevelChip({ level }: { level: keyof typeof LEVEL_STYLES }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1.5 rounded-[7px] px-[9px] text-[12.5px] font-medium whitespace-nowrap',
        LEVEL_STYLES[level]
      )}
    >
      <span className='size-1.5 rounded-full bg-current' />
      {level === 'closely' ? 'Review closely' : 'Heads-up'}
    </span>
  );
}

export function TrafficLights() {
  const ring = 'size-3 flex-none rounded-full shadow-[inset_0_0_0_.5px_rgb(0_0_0/0.25)]';
  return (
    <>
      <span className={cn(ring, 'bg-[#FF5F57]')} />
      <span className={cn(ring, 'bg-[#FEBC2E]')} />
      <span className={cn(ring, 'bg-[#28C840]')} />
    </>
  );
}

export function MiniBars({ widths }: { widths: readonly number[] }) {
  return (
    <div className='flex flex-1 flex-col gap-[5px]'>
      {widths.map((width, index) => (
        <span key={index} className='h-2 rounded-[3px] bg-[#2A2A28]' style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}

export function KensaMark({ className, strokeWidth = 1.9 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox='0 0 16 16'
      className={className}
      fill='none'
      stroke='#F2F1EE'
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      aria-hidden='true'
    >
      <path d='M3 6.25h5M5.5 3.75v5M8 12.25h5' />
    </svg>
  );
}
