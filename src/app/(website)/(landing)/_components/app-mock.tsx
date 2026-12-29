import { AppMockDetail } from './app-mock-detail';
import { AppMockInbox } from './app-mock-inbox';
import { AppMockSidebar } from './app-mock-sidebar';

// The preview keeps the colors of the app, not the colors of the site.
const APP_COLORS =
  '[--foreground:#f2f1ee] [--muted:#a8a6a0] [--secondary:#262624] [--subtle:#85837d] text-foreground bg-[#141413]';

export function AppMock() {
  return (
    <div className='cut relative mx-3 mt-16 rounded-[26px] p-2.5 min-[760px]:mx-auto min-[760px]:mt-20 min-[760px]:w-[calc(100%-48px)] min-[760px]:max-w-[1248px]'>
      <div
        aria-hidden='true'
        className={`${APP_COLORS} grid overflow-hidden rounded-[17px] text-[13px] leading-[18px] min-[900px]:grid-cols-[320px_minmax(0,1fr)] min-[1180px]:grid-cols-[216px_320px_minmax(0,1fr)]`}
      >
        <AppMockSidebar />
        <AppMockInbox />
        <AppMockDetail />
      </div>
    </div>
  );
}
