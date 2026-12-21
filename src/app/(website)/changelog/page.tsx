import Link from 'next/link';
import { FaDownload, FaRss } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';

import { constructMetadata } from '@/lib/custom/meta';
import { getReleases } from '@/lib/releases';
import { getRoadmap } from '@/lib/roadmap';

import { website } from '@/constants';

import { ActionLink } from '../_components/action-link';
import { DiffRow } from '../_components/diff-row';
import { PageContainer } from '../_components/page-container';
import { PageShell } from '../_components/page-shell';
import { ReleaseNotes } from './_components/release-notes';
import { TimelineEntry } from './_components/timeline-entry';

export const metadata = constructMetadata({
  title: 'Changelog',
  description: 'Every Kensa release, newest first.'
});

export default async function ChangelogPage() {
  const [releases, roadmap] = await Promise.all([getReleases(), getRoadmap()]);
  const [latest] = releases;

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
            {latest ? (
              <ActionLink href='/download' variant='primary' size='md' icon={<FaDownload className='size-3.5' />}>
                Download {latest.version}
              </ActionLink>
            ) : null}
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
        {releases.map((release) => {
          const current = release === latest;
          return (
            <TimelineEntry
              key={release.version}
              label={release.version}
              sublabel={release.publishedOn}
              badge={current ? 'Latest' : undefined}
              badgeClassName='bg-[#D6A6F5]/14 text-[#D6A6F5]'
              current={current}
            >
              <ReleaseNotes notes={release.notes} />
              {current ? (
                <ul className='mt-6 flex flex-col gap-1'>
                  <DiffRow tone='warn'>
                    Builds aren&apos;t signed or notarised yet.{' '}
                    <Link href='/download#unsigned' className='text-warning hover:underline'>
                      Here&apos;s how to open them.
                    </Link>
                  </DiffRow>
                </ul>
              ) : null}
              <Link
                href={release.url}
                className='text-subtle hover:text-foreground mt-6 inline-flex items-center gap-2 text-sm'
              >
                <SiGithub className='size-3.5' aria-hidden='true' />
                Files for {release.version}
              </Link>
            </TimelineEntry>
          );
        })}
      </PageContainer>
    </PageShell>
  );
}
