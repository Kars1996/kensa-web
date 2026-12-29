import { SectionShell, TextGrid } from './mock-ui';

const FACTS = [
  {
    title: 'No Kensa account',
    body: "Nothing to sign up for. You sign in to your own GitLab, GitHub and Azure DevOps, and that's it."
  },
  {
    title: 'Tokens in your keychain',
    body: 'Stored by macOS Keychain or Windows Credential Manager, never in a file.'
  },
  {
    title: 'Fine on a locked-down network',
    body: 'If your machine can reach your instance, Kensa works. No outside service in the way.'
  }
] as const;

function PlaceCard({ title, detail }: { title: string; detail: string }) {
  return (
    <div className='plate px-6 py-5 text-[15px] leading-[1.45]'>
      <span className='block text-[19px] font-semibold tracking-[-0.015em]'>{title}</span>
      <span className='text-subtle'>{detail}</span>
    </div>
  );
}

export function PrivacySection() {
  return (
    <SectionShell id='private'>
      <h2 className='display-size max-w-[900px] font-semibold text-balance'>
        <span className='metal-text'>Your code goes from your machine to your GitLab. Nowhere else.</span>
      </h2>
      <div className='cut mt-14 grid rounded-[26px] p-5 min-[620px]:grid-cols-[1fr_minmax(60px,1fr)_1fr] min-[620px]:items-center'>
        <PlaceCard title='Your Mac or PC' detail='Kensa, your clones, your keychain' />
        <div
          aria-hidden='true'
          className='red-groove h-16 w-3.5 justify-self-center shadow-[inset_0_0_0_1px_#0a0b0c] max-[619px]:[--groove-angle:90deg] min-[620px]:h-3.5 min-[620px]:w-full'
        />
        <PlaceCard title='Your GitLab' detail='gitlab.studio.internal' />
      </div>
      <TextGrid items={FACTS} />
    </SectionShell>
  );
}
