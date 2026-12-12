import { AppMockDetail } from './app-mock-detail';
import { AppMockInbox } from './app-mock-inbox';
import { AppMockSidebar } from './app-mock-sidebar';

const CALLOUT =
  'absolute flex rounded-xl bg-[rgb(18_18_17/0.86)] text-[13px] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_12px_40px_rgb(0_0_0/0.5)] backdrop-blur-[14px] -translate-y-1/2 @max-[900px]:hidden';

export function AppMock() {
  return (
    <div className='relative z-[2] mt-[clamp(48px,6cqw,88px)] flex justify-center px-[clamp(20px,4cqw,48px)] perspective-[2400px] [--s:0.82] @max-[1240px]:[--s:0.6] @max-[900px]:[--s:0.42] @max-[640px]:[--s:0.24]'>
      <div className='relative h-[calc(900px*var(--s))] w-[calc(1440px*var(--s))] origin-top overflow-hidden rounded-[14px] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_120px_rgb(0_0_0/0.7),0_0_160px_rgb(177_108_234/0.12)] transform-[rotateX(10deg)]'>
        <div
          aria-hidden='true'
          className='pointer-events-none h-[900px] w-[1440px] origin-top-left scale-[var(--s)] font-sans text-[13px] leading-5 antialiased'
        >
          <div className='relative flex h-[900px] w-full flex-col overflow-hidden rounded-xl bg-[#0C0C0B] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]'>
            <div className='flex min-h-0 flex-1'>
              <AppMockSidebar />
              <section className='bg-inset relative m-2 ml-0 flex min-w-0 flex-1 flex-col overflow-hidden rounded-[14px] shadow-[0_0_0_1px_rgb(255_255_255/0.06)]'>
                <div className='flex min-h-0 flex-1'>
                  <AppMockInbox />
                  <AppMockDetail />
                </div>
              </section>
            </div>
          </div>
        </div>
        <div aria-hidden='true' className='absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-b from-transparent to-background' />
      </div>
      <div
        className={`${CALLOUT} items-center gap-2 px-3 py-2 left-[calc(50%_-_1440px*var(--s)/2_+_1440px*var(--s)*0.27)] top-[calc(900px*var(--s)*0.05)]`}
      >
        <span className='inline-flex h-6 items-center gap-1.5 rounded-[7px] bg-[#FF8156]/13 px-[9px] text-[12.5px] font-medium whitespace-nowrap text-[#FF8156]'>
          <span className='size-1.5 rounded-full bg-current' />
          Review closely
        </span>
        <span>
          5 files flagged by <span className='font-mono'>.kensa.yml</span>
        </span>
      </div>
      <div
        className={`${CALLOUT} flex-col gap-1 px-3.5 py-2.5 left-[calc(50%_-_1440px*var(--s)/2_+_1440px*var(--s)*0.7)] top-[calc(900px*var(--s)*0.44)]`}
      >
        <span className='font-medium'>147 lines that matter</span>
        <span className='text-subtle font-mono text-xs'>of 753 changed · the rest folded</span>
      </div>
    </div>
  );
}
