import { cn } from '@/lib/utils';

type Props = {
  removed: string;
  added: string;
  as?: 'h1' | 'h2';
};

const ROW = 'grid grid-cols-[auto_minmax(0,1fr)] gap-[0.38em]';
const MARK = 'relative h-[1.06em] w-[0.62em]';
const BAR = 'absolute rounded-full';
const METAL_BAR = 'bg-linear-to-b from-white to-[#b9bcc3] drop-shadow-[0_2px_2px_#0009]';

export function DiffHeading({ removed, added, as: Tag = 'h2' }: Props) {
  return (
    <Tag className='display-size grid gap-1.5 font-semibold'>
      <del className={cn(ROW, 'engraved hover:text-destructive no-underline transition-colors duration-350')}>
        <span aria-hidden='true' className={MARK}>
          <span
            className={cn(
              BAR,
              'red-groove top-[0.5em] left-0 h-[0.18em] w-full shadow-[0_0_0_1px_#0a0b0c,0_1.5px_0_1px_#ffffff30]'
            )}
          />
        </span>
        <span>{removed}</span>
      </del>
      <span className={ROW}>
        <span aria-hidden='true' className={MARK}>
          <span className={cn(BAR, METAL_BAR, 'top-[0.5em] left-0 h-[0.18em] w-full')} />
          <span className={cn(BAR, METAL_BAR, 'top-[0.28em] left-[0.22em] h-[0.62em] w-[0.18em]')} />
        </span>
        <span className='metal-text'>{added}</span>
      </span>
    </Tag>
  );
}
