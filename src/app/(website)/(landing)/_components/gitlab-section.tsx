import { FaGithub, FaGitlab } from 'react-icons/fa';

import { AzureDevopsIcon } from '@/components/global/azure-devops-icon';

import { PanelBar, SectionShell, TextGrid } from './mock-ui';

const HOSTS = [
  { name: 'GitLab self-managed', Icon: FaGitlab },
  { name: 'GitLab.com', Icon: FaGitlab },
  { name: 'GitHub.com', Icon: FaGithub },
  { name: 'GitHub Enterprise Server', Icon: FaGithub },
  { name: 'Azure DevOps Services', Icon: AzureDevopsIcon }
] as const;

const CHECKS = [
  { label: 'Reached gitlab.studio.internal', detail: '84 ms' },
  { label: 'TLS verified with studio-root-ca.pem', detail: 'SHA-256 9F:2C…41' },
  { label: 'GitLab 17.5.2, self-managed', detail: 'Enterprise' },
  { label: 'Scopes: api, read_user, read_repository', detail: 'expires Feb 2027' }
] as const;

const FEATURES = [
  {
    title: 'Your certificate authority',
    body: 'Point Kensa at your root CA, or trust the system store. Self-signed instances just work.'
  },
  {
    title: 'Draft notes, sent in one go',
    body: 'Write comments as you read. They publish together as one review, the way GitLab means it.'
  },
  {
    title: 'Versions, not guesses',
    body: 'Each push is a version. Compare any two, or just what changed since you looked.'
  },
  {
    title: 'Approvals and code owners',
    body: 'See who still has to approve and which files they own, before you merge.'
  },
  {
    title: 'Pipelines beside the diff',
    body: 'Failed job? Its log opens right next to the diff, not in another tab.'
  },
  {
    title: 'Merge requests from a push',
    body: 'Open one straight from your branch with push options. No browser tab.'
  }
] as const;

function ConnectionPanel() {
  return (
    <div className='plate min-w-0'>
      <PanelBar className='items-start'>
        <div>
          <span className='text-foreground block text-base font-semibold'>gitlab.studio.internal</span>
          signed in as @kars with a custom CA
        </div>
        <span className='text-success ml-auto'>Connected</span>
      </PanelBar>
      {CHECKS.map((check) => (
        <div
          key={check.label}
          className='flex flex-wrap items-baseline gap-x-3 px-5 py-3 text-[15px] leading-[1.4] not-last:border-b not-last:border-black/40'
        >
          <span>{check.label}</span>
          <span className='text-subtle ml-auto font-mono text-[13px]'>{check.detail}</span>
        </div>
      ))}
    </div>
  );
}

export function GitlabSection() {
  return (
    <SectionShell id='gitlab'>
      <div className='grid gap-6 min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-16'>
        <div className='min-w-0'>
          <h2 className='display-size font-semibold text-balance'>
            <span className='metal-text'>Built for the GitLab you run.</span>
          </h2>
          <p className='text-muted-foreground mt-5 text-lg text-pretty'>
            Most review tools treat self-managed GitLab as an afterthought. Kensa was built against it: internal hosts,
            your own certificates, and the review features GitLab actually has.
          </p>
          <div className='mt-7 flex flex-wrap gap-2.5 text-sm'>
            {HOSTS.map((host) => (
              <span key={host.name} className='metal-dark inline-flex h-9 items-center gap-2 rounded-[10px] px-3'>
                <host.Icon className='size-3.5' />
                {host.name}
              </span>
            ))}
          </div>
        </div>
        <ConnectionPanel />
      </div>
      <TextGrid items={FEATURES} className='mt-16' />
    </SectionShell>
  );
}
