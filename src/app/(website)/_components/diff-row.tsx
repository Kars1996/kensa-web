import { cn } from '@/lib/utils';

type Props = {
  tone: 'add' | 'remove' | 'plan' | 'warn';
  children: React.ReactNode;
};

const TONES = {
  add: { row: 'bg-success/6', mark: 'text-success', glyph: '+' },
  remove: { row: 'bg-destructive/6', mark: 'text-destructive', glyph: '−' },
  plan: { row: 'bg-info/6', mark: 'text-info', glyph: '~' },
  warn: { row: 'bg-warning/6', mark: 'text-warning', glyph: '!' }
} as const;

export function DiffRow({ tone, children }: Props) {
  const styles = TONES[tone];
  return (
    <li className={cn('grid grid-cols-[28px_minmax(0,1fr)] items-baseline rounded-lg py-2 pr-3 pl-1.5', styles.row)}>
      <span className={cn('text-center font-mono text-sm', styles.mark)}>{styles.glyph}</span>
      <span className='text-[15px] leading-[1.55] text-[#D9D7D1]'>{children}</span>
    </li>
  );
}
