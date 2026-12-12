import { FaKey, FaLock, FaTimes } from 'react-icons/fa';

import { cn } from '@/lib/utils';

import { Eyebrow, SectionShell } from './mock-ui';

const CARDS = [
  {
    icon: FaTimes,
    title: 'No Kensa account',
    body: "Nothing to sign up for. You sign in to your own GitLab, GitHub and Azure DevOps, and that's it."
  },
  {
    icon: FaKey,
    title: 'Tokens in your keychain',
    body: 'Stored by macOS Keychain or Windows Credential Manager, never in a file.'
  },
  {
    icon: FaLock,
    title: 'Fine on a locked-down network',
    body: 'If your machine can reach your instance, Kensa works. No outside service in the way.'
  }
] as const;

type NodeCardProps = {
  dot: string;
  title: string;
  detail: string;
};

function NodeCard({ dot, title, detail }: NodeCardProps) {
  return (
    <div className='flex min-w-[210px] flex-col items-center gap-1.5 rounded-2xl bg-[#121211] px-[26px] py-[18px] shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_20px_60px_rgb(0_0_0/0.4)]'>
      <span className='flex items-center gap-2 font-medium'>
        <span className={cn('size-2 rounded-full', dot)} />
        {title}
      </span>
      <span className='text-subtle font-mono text-xs'>{detail}</span>
    </div>
  );
}

export function PrivacySection() {
  return (
    <SectionShell
      id='private'
      className='bg-[radial-gradient(60%_50%_at_50%_40%,rgb(92_201_138/0.05),transparent_70%)]'
    >
      <div className='flex flex-col items-center gap-6 text-center'>
        <Eyebrow>Local-first</Eyebrow>
        <h2 className='max-w-[900px] text-[clamp(32px,4.6cqw,60px)] leading-[1.08] font-semibold tracking-[-0.035em]'>
          Your code goes from your machine to your GitLab. <span className='text-subtle'>Nowhere else.</span>
        </h2>
      </div>
      <div className='mt-14 flex flex-col items-center gap-7'>
        <div className='flex w-full max-w-[820px] items-center gap-[18px] @max-[640px]:flex-col @max-[640px]:items-stretch'>
          <NodeCard dot='bg-foreground' title='Your Mac or PC' detail='Kensa, your clones, your keychain' />
          <div
            aria-hidden='true'
            className='animate-flow h-0.5 min-w-[60px] flex-[1_1_80px] bg-[repeating-linear-gradient(90deg,#5CC98A_0_10px,transparent_10px_16px)] bg-[length:48px_2px] opacity-80 @max-[640px]:hidden'
          />
          <NodeCard dot='bg-[#FC6D26]' title='Your GitLab' detail='gitlab.studio.internal' />
        </div>
        <div className='flex min-w-[210px] flex-col items-center gap-1.5 rounded-2xl bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.03)_0_6px,transparent_6px_12px)] px-[26px] py-[18px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)]'>
          <span className='text-subtle font-medium line-through decoration-negative'>A Kensa cloud</span>
          <span className='font-mono text-xs text-[#6F6D68]'>doesn&apos;t exist</span>
        </div>
      </div>
      <div className='mx-auto mt-14 grid max-w-[980px] grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4'>
        {CARDS.map((card) => (
          <div
            key={card.title}
            className='bg-well flex flex-col gap-2 rounded-2xl p-[22px] shadow-[0_0_0_1px_rgb(255_255_255/0.07)]'
          >
            <card.icon className='size-[18px]' aria-hidden='true' />
            <span className='mt-1 font-semibold'>{card.title}</span>
            <span className='text-muted-foreground text-sm leading-normal'>{card.body}</span>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
