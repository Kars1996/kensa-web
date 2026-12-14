import { FaCheck, FaFlask, FaLock, FaShieldAlt } from 'react-icons/fa';

import { constructMetadata } from '@/lib/custom/meta';

import { contactUrl, legalOwner } from '@/constants';

import { LegalLayout } from '../_components/legal-layout';

export const metadata = constructMetadata({
  title: 'Terms of use',
  description: 'The plain-language terms for using Kensa and this website.'
});

const SUMMARY = [
  { icon: FaCheck, text: 'You can use Kensa for personal and work projects.' },
  { icon: FaLock, text: 'Your code stays yours, and stays on your machine.' },
  { icon: FaShieldAlt, text: "Only connect to repositories you're allowed to access." },
  { icon: FaFlask, text: "It's preview software: expect bugs, keep your usual checks." }
] as const;

const SECTIONS = [
  {
    id: 'terms-1',
    title: 'Agreeing to these terms',
    body: (
      <p>
        These terms are between you and {legalOwner}. By downloading or using Kensa you agree to them. If you use
        Kensa for an organisation, you&apos;re agreeing on its behalf and confirm you&apos;re allowed to.
      </p>
    )
  },
  {
    id: 'terms-2',
    title: 'Your licence to use Kensa',
    body: (
      <p>
        We give you a personal, non-exclusive, non-transferable licence to install and use Kensa at no charge during
        the preview. If the source code is published under an open source licence, that licence governs the code and
        these terms cover everything else.
      </p>
    )
  },
  {
    id: 'terms-3',
    title: 'Preview software',
    body: (
      <p>
        Kensa is in preview. Features may change or go away, and there will be bugs. Don&apos;t rely on it as the only
        check before code reaches production.
      </p>
    )
  },
  {
    id: 'terms-4',
    title: 'Your code and accounts',
    body: (
      <>
        <p>
          Your code, merge requests and comments stay yours. Kensa works with them on your device on your behalf.
        </p>
        <p>
          You&apos;re responsible for having permission to access the repositories and instances you connect, and for
          following their rules and your employer&apos;s policies.
        </p>
      </>
    )
  },
  {
    id: 'terms-5',
    title: 'Acceptable use',
    body: (
      <p>
        Don&apos;t use Kensa to access systems you aren&apos;t authorised to access, to break the law, or to overload
        a host. Don&apos;t copy, modify or reverse engineer Kensa except where the law or its licence allows it.
      </p>
    )
  },
  {
    id: 'terms-6',
    title: 'Other services',
    body: (
      <p>
        GitLab, GitHub and the instances you connect to are run by others. Their own terms apply to your use of them,
        and we aren&apos;t responsible for them.
      </p>
    )
  },
  {
    id: 'terms-7',
    title: 'Updates',
    body: (
      <p>
        We may release updates that fix problems or change features. Kensa checks GitHub Releases and tells you when
        an update is available. You choose when to install it.
      </p>
    )
  },
  {
    id: 'terms-8',
    title: 'No warranty',
    body: (
      <p>
        Kensa is provided as is and as available. As far as the law allows, we make no promises that it will be
        error-free, uninterrupted or fit for a particular purpose.
      </p>
    )
  },
  {
    id: 'terms-9',
    title: 'Limits on liability',
    body: (
      <p>
        As far as the law allows, we aren&apos;t liable for indirect or consequential losses, or for lost data or
        profits. Because Kensa is free during the preview, our total liability is limited to the amount you paid us,
        which is nothing. Nothing here limits liability that can&apos;t be limited by law.
      </p>
    )
  },
  {
    id: 'terms-10',
    title: 'Ending this agreement',
    body: (
      <p>
        You can stop using Kensa at any time by uninstalling it. We may end your licence if you seriously break these
        terms. The sections on warranty, liability and governing law still apply afterwards.
      </p>
    )
  },
  {
    id: 'terms-11',
    title: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of the place where {legalOwner} is based, and disputes go to the courts
        there, unless the law where you live says otherwise.
      </p>
    )
  },
  {
    id: 'terms-12',
    title: 'Changes and contact',
    body: (
      <p>
        If we change these terms, we&apos;ll update the date at the top and mention it in the changelog. Questions go
        to{' '}
        <a href={contactUrl} className='underline underline-offset-4'>
          the Kensa issue tracker
        </a>
        .
      </p>
    )
  }
] as const;

export default function TermsPage() {
  return (
    <LegalLayout title='Terms of use' current='terms' sections={SECTIONS}>
      <ul className='flex flex-col gap-2.5'>
        {SUMMARY.map(({ icon: Icon, text }) => (
          <li key={text} className='flex gap-3 text-[15.5px] leading-[1.55] text-[#D9D7D1]'>
            <Icon className='mt-1 size-4 flex-none' aria-hidden='true' />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </LegalLayout>
  );
}
