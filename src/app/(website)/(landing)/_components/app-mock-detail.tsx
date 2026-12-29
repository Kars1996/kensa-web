import { FaFlag } from 'react-icons/fa';

const STATS = [
  { value: '147', label: 'lines that matter' },
  { value: '~15 min', label: 'to review' },
  { value: '7 of 15', label: 'files shown' },
  { value: '2', label: 'threads open' }
] as const;

const BREAKDOWN = [
  { flex: 147, color: '#f2f1ee' },
  { flex: 178, color: '#5cc98a88' },
  { flex: 313, color: '#6ea8f788' },
  { flex: 115, color: '#b16cea88' }
] as const;

const FLAGGED = [
  { name: 'Auth and sessions', detail: 'src/auth/**', files: '2 files', color: '#ff8156' },
  { name: 'Database migrations', detail: 'NOT NULL without DEFAULT', files: '1 file', color: '#ff8156' },
  { name: 'CI pipeline weakened', detail: 'allow_failure added', files: '1 file', color: '#ff8156' },
  { name: 'Dependency added', detail: 'jose 5.9.6', files: '1 file', color: '#f2b46b' }
] as const;

export function AppMockDetail() {
  return (
    <div className='grid min-w-0 content-start gap-5 px-7 py-5.5 max-[899px]:hidden'>
      <div>
        <div className='text-2xl leading-[30px] font-semibold tracking-[-0.015em]'>Rotate session tokens on password change</div>
        <div className='text-muted-foreground mt-2'>
          <span className='text-foreground'>Marco Bellini</span> opened 2 days ago
          <span className='ml-3 font-mono text-xs'>feat/token-version → main</span>
        </div>
      </div>
      <div className='text-muted-foreground rounded-[12px] bg-[#ff81561a] px-4 py-3.5 text-sm leading-[21px] shadow-[inset_0_0_0_1px_#ff815633]'>
        <span className='text-foreground block font-medium'>Merge is waiting on you</span>
        You&apos;re the required code owner for <span className='font-mono text-[12.5px]'>src/auth/</span>. Dana left a
        suggestion; Marco hasn&apos;t pushed since.
      </div>
      <div className='text-muted-foreground grid grid-cols-4 gap-4 text-xs'>
        {STATS.map((stat) => (
          <div key={stat.label}>
            <span className='text-foreground block text-xl leading-[26px] font-semibold'>{stat.value}</span>
            {stat.label}
          </div>
        ))}
      </div>
      <div className='flex h-2 gap-[3px]'>
        {BREAKDOWN.map((part) => (
          <span key={part.color} className='rounded-[3px]' style={{ flex: part.flex, background: part.color }} />
        ))}
      </div>
      <div>
        <div className='text-subtle mb-1 text-xs'>Flagged</div>
        {FLAGGED.map((flag) => (
          <div key={flag.name} className='flex h-[34px] items-center gap-2.5 text-[13.5px]'>
            <FaFlag className='size-2.5 flex-none' style={{ color: flag.color }} />
            <span className='w-[170px] flex-none font-medium'>{flag.name}</span>
            <span className='text-muted-foreground truncate font-mono text-xs'>{flag.detail}</span>
            <span className='text-subtle ml-auto flex-none text-xs'>{flag.files}</span>
          </div>
        ))}
      </div>
      <span className='inline-flex h-8 items-center justify-self-start rounded-[8px] bg-[#f2f0eb] px-3 font-semibold text-[#141413]'>
        Start review
      </span>
    </div>
  );
}
