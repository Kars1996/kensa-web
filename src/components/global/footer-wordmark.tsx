import { AsciiField } from '@/components/global/ascii-field';
import { website } from '@/constants';
import { cn } from '@/lib/utils';

const GUTTER = 'flex w-[clamp(24px,5cqw,72px)] flex-none justify-center font-mono text-[clamp(12px,2.4cqw,32px)]';

const WORD =
  'block text-center text-[34cqw] leading-[0.85] font-semibold tracking-[-0.05em] whitespace-nowrap';

function Word({ className }: { className?: string }) {
  return <span className={cn('col-start-1 row-start-1', WORD, className)}>{website.name}</span>;
}

export function FooterWordmark() {
  return (
    <div aria-hidden='true' className='pointer-events-none mx-auto max-w-[1600px] select-none'>
      <div className='bg-destructive/[0.04] flex h-[8cqw] items-center overflow-hidden'>
        <span className={cn(GUTTER, 'text-destructive/50 self-start pt-[1.2cqw]')}>−</span>
        <span className='text-destructive/20 flex-1 text-center text-[6cqw] leading-none font-semibold tracking-[-0.04em] line-through decoration-[0.5cqw]'>
          {website.name}
        </span>
      </div>
      <div className='bg-success/[0.05] relative flex h-[24cqw] overflow-hidden'>
        <span className={cn(GUTTER, 'text-success/60 pt-[1.2cqw]')}>+</span>
        <div className='relative grid flex-1 overflow-hidden'>
          <div className='absolute inset-x-[8%] bottom-0 h-[14cqw] bg-[radial-gradient(ellipse_at_50%_100%,rgb(177_108_234/0.4),rgb(255_94_105/0.18)_45%,transparent_72%)] blur-2xl' />
          <Word className='translate-y-[1.5cqw] text-white/[0.02]' />
          <Word className='translate-y-[1cqw] text-white/[0.035]' />
          <Word className='translate-y-[0.5cqw] text-white/[0.055]' />
          <Word className='text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.22)]' />
          <Word className='bg-linear-to-b from-white/25 to-transparent to-90% bg-clip-text text-transparent' />
          <div className='absolute inset-0 bg-black mix-blend-screen'>
            <div className='absolute inset-0'>
              <AsciiField strength={1.4} />
            </div>
            <span className={cn('absolute inset-0 bg-black text-white mix-blend-multiply', WORD)}>{website.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
