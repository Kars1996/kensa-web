import { FaCheck, FaCodeBranch, FaGithub, FaGitlab, FaEllipsisH, FaRegCommentAlt, FaShieldAlt, FaStream } from 'react-icons/fa';

import { AzureDevopsIcon } from '@/components/global/azure-devops-icon';

import { Eyebrow, SectionShell } from './mock-ui';

const HOSTS = [
  { name: 'GitLab self-managed', Icon: FaGitlab, color: '#FC6D26' },
  { name: 'GitLab.com', Icon: FaGitlab, color: '#FC6D26' },
  { name: 'GitHub.com', Icon: FaGithub, color: '#E4E2DC' },
  { name: 'GitHub Enterprise Server', Icon: FaGithub, color: '#E4E2DC' },
  { name: 'Azure DevOps Services', Icon: AzureDevopsIcon, color: '#4C9CF0' }
] as const;

const CHECKS = [
  { label: 'Reached gitlab.studio.internal', detail: '84 ms' },
  { label: 'TLS verified with studio-root-ca.pem', detail: 'SHA-256 9F:2C…41' },
  { label: 'GitLab 17.5.2, self-managed', detail: 'Enterprise' },
  { label: 'Scopes: api, read_user, read_repository', detail: 'expires Feb 2027' }
] as const;

const FEATURES = [
  {
    icon: FaShieldAlt,
    title: 'Your certificate authority',
    body: 'Point Kensa at your root CA, or trust the system store. Self-signed instances just work.'
  },
  {
    icon: FaRegCommentAlt,
    title: 'Draft notes, sent in one go',
    body: 'Write comments as you read. They publish together as one review, the way GitLab means it.'
  },
  {
    icon: FaStream,
    title: 'Versions, not guesses',
    body: 'Each push is a version. Compare any two, or just what changed since you looked.'
  },
  {
    icon: FaCheck,
    title: 'Approvals and code owners',
    body: 'See who still has to approve and which files they own, before you merge.'
  },
  {
    icon: FaEllipsisH,
    title: 'Pipelines beside the diff',
    body: 'Failed job? Its log opens right next to the diff, not in another tab.'
  },
  {
    icon: FaCodeBranch,
    title: 'Merge requests from a push',
    body: 'Open one straight from your branch with push options. No browser tab.'
  }
] as const;

function HostChip({ name, Icon, color }: (typeof HOSTS)[number]) {
  return (
    <span className='inline-flex h-[30px] items-center gap-2 rounded-[9px] bg-[#151514] px-3 text-[13px] text-[#D9D7D1] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]'>
      <Icon className='size-3.5' style={{ color }} />
      {name}
    </span>
  );
}

function ConnectionPanel() {
  return (
    <div className='rounded-[18px] bg-[#121211] px-[22px] py-5 shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_30px_80px_rgb(0_0_0/0.45)]'>
      <div className='flex items-center gap-3 pb-3.5 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'>
        <span className='size-2.5 rounded-full bg-[#FC6D26]' />
        <div className='flex flex-col'>
          <span className='text-[15px] font-medium'>gitlab.studio.internal</span>
          <span className='text-subtle font-mono text-xs'>signed in as @kars · custom CA</span>
        </div>
        <span className='flex-1' />
        <span className='bg-success/12 text-success inline-flex h-[22px] items-center rounded-md px-2 text-xs font-medium'>
          Connected
        </span>
      </div>
      <div className='flex flex-col pt-2.5'>
        {CHECKS.map((check) => (
          <div key={check.label} className='flex min-h-[38px] flex-wrap items-center gap-2.5'>
            <span className='bg-success grid size-4 flex-none place-items-center rounded-full text-[#0E2016]'>
              <FaCheck className='size-[9px]' aria-hidden='true' />
            </span>
            <span className='text-sm'>{check.label}</span>
            <span className='flex-1' />
            <span className='text-subtle font-mono text-xs @max-[640px]:hidden'>{check.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GitlabSection() {
  return (
    <SectionShell id='gitlab'>
      <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,480px),1fr))] items-center gap-14'>
        <div className='flex flex-col gap-6'>
          <Eyebrow>Self-managed GitLab, first</Eyebrow>
          <h2 className='text-[clamp(34px,4.2cqw,56px)] leading-[1.05] font-semibold tracking-[-0.035em]'>
            Built for the GitLab you run.
          </h2>
          <p className='text-muted-foreground max-w-[520px] text-lg leading-[1.6]'>
            Most review tools treat self-managed GitLab as an afterthought. Kensa was built against it: internal hosts,
            your own certificates, and the review features GitLab actually has.
          </p>
          <div className='flex flex-wrap gap-2'>
            {HOSTS.map((host) => (
              <HostChip key={host.name} {...host} />
            ))}
          </div>
        </div>
        <ConnectionPanel />
      </div>
      <div className='mt-16 grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] gap-px overflow-hidden rounded-[18px] bg-white/[0.07] shadow-[0_0_0_1px_rgb(255_255_255/0.07)]'>
        {FEATURES.map((feature) => (
          <div key={feature.title} className='flex flex-col gap-2.5 bg-[#0E0E0D] p-[26px]'>
            <feature.icon className='size-5' aria-hidden='true' />
            <span className='mt-1.5 text-base font-semibold'>{feature.title}</span>
            <span className='text-muted-foreground text-[14.5px] leading-[1.55]'>{feature.body}</span>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
