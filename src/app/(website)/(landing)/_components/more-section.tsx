import {
  MenuBarMock,
  NativeWindowsMock,
  PaletteMock,
  PipelineMock,
  SplitUnifiedMock,
  ThreadMock
} from './mock-more';
import { MockCard, MockGrid, SectionShell } from './mock-ui';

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
      <h2 className='display-size font-semibold text-balance'>
        <span className='metal-text'>Everything a review needs.</span>
        <br />
        <span className='engraved'>Nothing it doesn&apos;t.</span>
      </h2>
      <MockGrid>
        {CARDS.map((card) => (
          <MockCard key={card.title} title={card.title} body={card.body}>
            <card.mock />
          </MockCard>
        ))}
      </MockGrid>
    </SectionShell>
  );
}
