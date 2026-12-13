import Link from 'next/link';
import { FaDownload, FaRss } from 'react-icons/fa';

import { constructMetadata } from '@/lib/custom/meta';

import { knownIssues, releaseDate, releaseHighlights, roadmap, website } from '@/constants';

import { ActionLink } from '../_components/action-link';
import { DiffRow } from '../_components/diff-row';
import { InlineCode } from '../_components/inline-code';
import { PageContainer } from '../_components/page-container';
import { PageShell } from '../_components/page-shell';
import { TimelineEntry } from './_components/timeline-entry';

export const metadata = constructMetadata({
  title: 'Changelog',
  description: `Every Kensa release, newest first. Kensa ${website.version} is the first preview.`
});

const LIST_HEADING = 'mt-8 mb-3 flex items-center gap-2.5 text-[15px] font-semibold';

function renderHighlight(text: string) {
  const [before, after] = text.split('.kensa.yml');
  if (after === undefined) return text;
  return (
    <>
      {before}
      <InlineCode>.kensa.yml</InlineCode>
      {after}
    </>
  );
}

export default function ChangelogPage() {
  return (
    <PageShell>
      <PageContainer>
        <div className='flex flex-wrap items-end gap-6 pt-[clamp(64px,8cqw,104px)] pb-[clamp(48px,6cqw,72px)]'>
          <div className='flex flex-[1_1_420px] flex-col gap-4'>
            <span className='text-subtle font-mono text-[12.5px] tracking-[0.04em] uppercase'>Changelog</span>
            <h1 className='text-[clamp(40px,5.4cqw,72px)] leading-[1.04] font-semibold tracking-[-0.04em]'>
              What&apos;s new in Kensa
            </h1>
            <p className='text-muted-foreground max-w-[560px] text-lg leading-[1.6]'>
              Every release, newest first. Builds are previews until 1.0, so expect things to move.
            </p>
          </div>
          <div className='flex flex-wrap gap-2.5'>
            <ActionLink href={`${website.repoUrl}/releases.atom`} variant='solid' size='md' icon={<FaRss className='size-3.5' />}>
              RSS feed
            </ActionLink>
            <ActionLink
              href='/download'
              variant='primary'
              size='md'
              icon={<FaDownload className='size-3.5' />}
            >
              Download {website.version}
            </ActionLink>
          </div>
        </div>
      </PageContainer>
      <PageContainer>
        <TimelineEntry label='Next' sublabel='In progress' badge='Planned' badgeClassName='bg-info/14 text-info'>
          <h2 className='text-muted-foreground mb-3 text-[clamp(22px,2.4cqw,28px)] font-semibold tracking-[-0.02em]'>
            What we&apos;re working on
          </h2>
          <p className='text-subtle mb-5 text-[15.5px]'>Not promises, just the order we&apos;re working in.</p>
          <ul className='flex flex-col gap-1'>
            {roadmap.map((item) => (
              <DiffRow key={item} tone='plan'>
                {item}
              </DiffRow>
            ))}
          </ul>
        </TimelineEntry>
        <TimelineEntry
          label={website.version}
          sublabel={releaseDate}
          badge='Preview'
          badgeClassName='bg-[#D6A6F5]/14 text-[#D6A6F5]'
          current
        >
          <h2 className='mb-3 text-[clamp(26px,3cqw,34px)] leading-[1.15] font-semibold tracking-[-0.03em]'>
            The first preview
          </h2>
          <p className='text-muted-foreground mb-7 max-w-[640px] text-[16.5px] leading-[1.65]'>
            Kensa is ready for people to try on real merge requests. It&apos;s built first for self-managed GitLab,
            with GitHub alongside. Everything runs on your machine.
          </p>
          <h3 className={LIST_HEADING}>
            New
            <span className='text-subtle font-mono text-xs font-normal'>{releaseHighlights.length}</span>
          </h3>
          <ul className='flex flex-col gap-1'>
            {releaseHighlights.map((item) => (
              <DiffRow key={item} tone='add'>
                {renderHighlight(item)}
              </DiffRow>
            ))}
          </ul>
          <h3 className={LIST_HEADING}>
            Known issues
            <span className='text-subtle font-mono text-xs font-normal'>{knownIssues.length + 1}</span>
          </h3>
          <ul className='flex flex-col gap-1'>
            <DiffRow tone='warn'>
              Builds aren&apos;t signed or notarised yet.{' '}
              <Link href='/download#unsigned' className='text-warning hover:underline'>
                Here&apos;s how to open them.
              </Link>
            </DiffRow>
            {knownIssues.map((item) => (
              <DiffRow key={item} tone='warn'>
                {item}
              </DiffRow>
            ))}
          </ul>
        </TimelineEntry>
      </PageContainer>
    </PageShell>
  );
}
