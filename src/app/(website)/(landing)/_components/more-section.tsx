import { Eyebrow, SectionShell } from './mock-ui';
import {
  MenuBarMock,
  NativeWindowsMock,
  PaletteMock,
  PipelineMock,
  SplitUnifiedMock,
  ThreadMock
} from './mock-more';

const CARDS = [
  {
    mock: SplitUnifiedMock,
    title: 'Split or unified',
    body: "Side by side when there's room, one column when there isn't. Word-level highlights either way."
  },
  {
    mock: ThreadMock,
    title: 'Threads and suggestions',
    body: 'Reply, resolve and apply suggested changes without leaving the diff.'
  },
  {
    mock: PaletteMock,
    title: 'Everything from the keyboard',
    body: 'Check out a branch, open a file in your editor, approve. One shortcut gets you there.'
  },
  {
    mock: MenuBarMock,
    title: 'In your menu bar',
    body: 'A count when reviews are waiting, a dot when something you own is flagged.'
  },
  {
    mock: PipelineMock,
    title: 'Pipelines inline',
    body: 'Job status sits on the merge request, with the failing log one click away.'
  },
  {
    mock: NativeWindowsMock,
    title: 'Native on Mac and Windows',
    body: 'Real traffic lights, real Snap Layouts. It belongs on the desktop it runs on.'
  }
] as const;

export function MoreSection() {
  return (
    <SectionShell id='more'>
      <div className='mb-12 flex flex-col gap-5'>
        <Eyebrow>And the rest</Eyebrow>
        <h2 className='text-[clamp(32px,4.6cqw,56px)] leading-[1.05] font-semibold tracking-[-0.035em]'>
          Everything a review needs.
          <br />
          <span className='text-subtle'>Nothing it doesn&apos;t.</span>
        </h2>
      </div>
      <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4'>
        {CARDS.map((card) => (
          <div
            key={card.title}
            className='bg-well flex min-w-0 flex-col gap-[18px] rounded-[20px] p-6 shadow-[0_0_0_1px_rgb(255_255_255/0.07)]'
          >
            <div className='flex min-h-[150px] flex-1 items-center justify-center'>
              <card.mock />
            </div>
            <div className='flex flex-col gap-[5px]'>
              <h3 className='text-base font-semibold'>{card.title}</h3>
              <p className='text-muted-foreground text-sm leading-normal'>{card.body}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
