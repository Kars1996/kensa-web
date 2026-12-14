import { constructMetadata } from '@/lib/custom/meta';

import { contactUrl, legalOwner } from '@/constants';

import { DiffRow } from '../_components/diff-row';
import { InlineCode } from '../_components/inline-code';
import { LegalLayout } from '../_components/legal-layout';

export const metadata = constructMetadata({
  title: 'Privacy policy',
  description: 'Kensa runs on your machine. It sends your code nowhere except the GitLab, GitHub and Azure DevOps hosts you connect.'
});

const NEVER = [
  'Sends your code, merge requests or comments to us',
  'Sees your GitLab or GitHub tokens',
  'Needs an account, or sells anything about you'
] as const;

const DOES = [
  'Talk directly to the hosts you add, from your machine',
  'Keep its data on your device, where you can delete it',
  'Check GitHub Releases for updates, so it learns when a new version exists'
] as const;

const SECTIONS = [
  {
    id: 'privacy-1',
    title: 'Who we are',
    body: (
      <>
        <p>
          Kensa is made by {legalOwner}. In this policy, &quot;we&quot; means {legalOwner}. If you have a question
          about your data, open an issue at{' '}
          <a href={contactUrl} className='underline underline-offset-4'>
            the Kensa issue tracker
          </a>
          .
        </p>
      </>
    )
  },
  {
    id: 'privacy-2',
    title: 'How the app works',
    body: (
      <>
        <p>
          Kensa is a desktop app. It connects from your computer straight to the GitLab, GitHub and Azure DevOps hosts you add, and
          to nothing else unless you turn on a feature that says otherwise.
        </p>
        <p>
          Merge requests, code, comments and pipeline results are downloaded from those hosts and stored in a database
          on your device so the app is fast and works offline. We never receive them.
        </p>
      </>
    )
  },
  {
    id: 'privacy-3',
    title: 'Your tokens and credentials',
    body: (
      <>
        <p>
          Access tokens you give Kensa are stored by your operating system, in the macOS Keychain or Windows
          Credential Manager. They are only ever sent to the host they belong to.
        </p>
        <p>Certificate files you add for a self-managed instance stay on your device.</p>
      </>
    )
  },
  {
    id: 'privacy-4',
    title: 'What we collect from the app',
    body: (
      <p>
        Nothing. Kensa has no account, no telemetry, no usage statistics and no crash reporting. If that ever changes,
        the new feature will be off until you turn it on, and we will say so in the changelog.
      </p>
    )
  },
  {
    id: 'privacy-5',
    title: 'Update checks',
    body: (
      <p>
        When Kensa checks for updates, it asks GitHub Releases whether a newer version exists. Like any web request,
        that includes your IP address, the app version and your operating system. GitHub receives these requests and
        handles them under its own privacy statement. We do not receive them and we do not run an update server.
      </p>
    )
  },
  {
    id: 'privacy-6',
    title: 'This website',
    body: (
      <>
        <p>
          This website is static information about Kensa. It has no accounts, no forms and no analytics. Its host keeps
          standard server logs, including IP addresses, as hosts normally do.
        </p>
        <p>
          Download links go to GitHub Releases. GitHub handles those downloads under its own terms and privacy
          statement.
        </p>
      </>
    )
  },
  {
    id: 'privacy-7',
    title: 'If you contact us',
    body: (
      <p>
        If you open an issue or write to us, we keep your message and your public profile or address so we can reply
        and follow up. We delete private messages when they are no longer needed for that. Public issues stay public
        on GitHub.
      </p>
    )
  },
  {
    id: 'privacy-8',
    title: 'Who we share data with',
    body: (
      <p>
        We don&apos;t sell personal data. We hold almost none. The only outside services involved are the ones named
        above: the GitLab, GitHub and Azure DevOps hosts you connect, GitHub Releases for downloads and update checks, and the host
        of this website.
      </p>
    )
  },
  {
    id: 'privacy-9',
    title: 'Your rights',
    body: (
      <>
        <p>
          Depending on where you live, you may have the right to see, correct or delete data we hold about you, or to
          object to how we use it. Contact us through the issue tracker and we&apos;ll answer as soon as we can.
        </p>
        <p>
          App data is on your device, so you can delete it yourself: remove Kensa and its data folder (in{' '}
          <InlineCode>~/Library/Application Support</InlineCode> on macOS or <InlineCode>%APPDATA%</InlineCode> on
          Windows), and its keychain entries.
        </p>
      </>
    )
  },
  {
    id: 'privacy-10',
    title: 'Children',
    body: <p>Kensa is a tool for developers and isn&apos;t meant for children under 16.</p>
  },
  {
    id: 'privacy-11',
    title: 'Changes to this policy',
    body: (
      <p>
        If we change this policy, we&apos;ll update the date at the top. If a change affects what the app sends
        anywhere, we&apos;ll say so in the changelog and in the app before it applies.
      </p>
    )
  }
] as const;

export default function PrivacyPage() {
  return (
    <LegalLayout title='Privacy policy' current='privacy' sections={SECTIONS}>
      <div className='flex flex-wrap gap-6'>
        <div className='flex flex-[1_1_280px] flex-col gap-1.5'>
          <span className='mb-1.5 font-semibold'>Kensa never</span>
          <ul className='flex flex-col gap-1.5'>
            {NEVER.map((item) => (
              <DiffRow key={item} tone='remove'>
                {item}
              </DiffRow>
            ))}
          </ul>
        </div>
        <div className='flex flex-[1_1_280px] flex-col gap-1.5'>
          <span className='mb-1.5 font-semibold'>Kensa does</span>
          <ul className='flex flex-col gap-1.5'>
            {DOES.map((item) => (
              <DiffRow key={item} tone='add'>
                {item}
              </DiffRow>
            ))}
          </ul>
        </div>
      </div>
    </LegalLayout>
  );
}
