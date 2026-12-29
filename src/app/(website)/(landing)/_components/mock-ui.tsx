import { DiffHeading } from '@/components/global/diff-heading';
import { cn } from '@/lib/utils';

type SectionShellProps = {
  id: string;
  children: React.ReactNode;
};

export function SectionShell({ id, children }: SectionShellProps) {
  return (
    <section id={id} className='mx-auto max-w-[1248px] scroll-mt-10 px-6 py-20 min-[900px]:py-24'>
      {children}
    </section>
  );
}

type DiffIntroProps = {
  removed: string;
  added: string;
  children: React.ReactNode;
};

export function DiffIntro({ removed, added, children }: DiffIntroProps) {
  return (
    <div className='max-w-[900px]'>
      <DiffHeading removed={removed} added={added} />
      <p className='text-muted-foreground mt-6 max-w-[620px] text-lg text-pretty'>{children}</p>
    </div>
  );
}

type TextGridProps = {
  items: readonly { title: string; body: string }[];
  className?: string;
};

export function TextGrid({ items, className }: TextGridProps) {
  return (
    <div className={cn('mt-12 grid gap-x-8 gap-y-7 min-[620px]:grid-cols-2 min-[900px]:grid-cols-3', className)}>
      {items.map((item) => (
        <div key={item.title}>
          <h3 className='font-semibold'>{item.title}</h3>
          <p className='text-muted-foreground text-base text-pretty'>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function MockGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className='mt-16 grid gap-x-6 gap-y-9 min-[620px]:grid-cols-2 min-[900px]:grid-cols-3'>{children}</div>
  );
}

type MockCardProps = {
  title: string;
  body: string;
  children: React.ReactNode;
};

export function MockCard({ title, body, children }: MockCardProps) {
  return (
    <div className='grid min-w-0 content-start gap-5'>
      <div className='cut flex h-43 flex-col justify-center gap-2 overflow-hidden p-5 text-[13px] leading-5'>{children}</div>
      <div>
        <h3 className='text-[19px] font-semibold tracking-[-0.015em]'>{title}</h3>
        <p className='text-muted-foreground mt-1 text-base text-pretty'>{body}</p>
      </div>
    </div>
  );
}

export function MockRow({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'flex min-h-[34px] items-center gap-2.5 rounded-[9px] bg-[#1f2023] px-3 whitespace-nowrap shadow-[inset_0_1px_0_#ffffff12]',
        className
      )}
      {...props}
    />
  );
}

export function PanelBar({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('text-muted-foreground flex items-center gap-2.5 border-b border-black/50 px-5 py-3.5 text-sm', className)}
      {...props}
    />
  );
}

type RuleRowProps = {
  index: number;
  level: 'closely' | 'heads-up';
  name: string;
  files: readonly string[];
  reason: string;
};

export function RuleRow({ index, level, name, files, reason }: RuleRowProps) {
  return (
    <div className='flex gap-3.5 px-5 py-4 text-[15px] leading-[1.45] not-last:border-b not-last:border-black/40'>
      <span
        className={cn(
          'grid size-6 flex-none place-items-center rounded-full font-mono text-xs font-medium',
          level === 'closely' ? 'bg-[#ff5a3c] text-[#1a0502]' : 'bg-warning text-[#251602]'
        )}
      >
        {index}
      </span>
      <div className='min-w-0'>
        <span className='font-semibold'>{name}</span>
        {files.map((file) => (
          <span key={file} className='block font-mono text-[13px] wrap-anywhere text-[#d4d6da]'>
            {file}
          </span>
        ))}
        <span className='text-subtle text-sm'>{reason}</span>
      </div>
    </div>
  );
}
