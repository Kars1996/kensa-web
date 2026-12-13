import { FaInfoCircle } from 'react-icons/fa';

import { unsignedMacSteps, unsignedWindowsSteps } from '@/constants';

import { InlineCode } from '../../_components/inline-code';
import { TrafficLights } from './window-mocks';

type Step = { title: string; body: string };

function StepList({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className='flex flex-col gap-4.5'>
      {steps.map((step, index) => (
        <li key={step.title} className='flex gap-3.5'>
          <span className='bg-card flex size-[26px] flex-none items-center justify-center rounded-full font-mono text-xs ring-1 ring-white/10'>
            {index + 1}
          </span>
          <div className='flex flex-col gap-1 pt-0.5'>
            <span className='font-medium'>{step.title}</span>
            <span className='text-muted-foreground text-[14.5px] leading-[1.55]'>{step.body}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

function StepsPanel({ title, adornment, children }: { title: string; adornment: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className='bg-well rounded-[18px] p-6.5 ring-1 ring-white/8'>
      <div className='mb-5.5 flex items-center gap-3'>
        {adornment}
        <h3 className='text-lg font-semibold'>{title}</h3>
      </div>
      {children}
    </div>
  );
}

export function UnsignedSteps() {
  return (
    <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-5'>
      <StepsPanel title='On a Mac' adornment={<TrafficLights />}>
        <StepList steps={unsignedMacSteps} />
        <div className='mt-5.5 flex flex-col gap-2.5'>
          <span className='text-subtle text-[13.5px]'>Comfortable in Terminal? This does the same thing:</span>
          <div className='overflow-hidden rounded-[14px] bg-[#0E0E0D] ring-1 ring-white/8'>
            <pre className='overflow-x-auto px-4.5 py-4 font-mono text-[13px] leading-[1.75] text-[#D9D7D1]'>
              xattr -dr com.apple.quarantine /Applications/Kensa.app
            </pre>
          </div>
        </div>
      </StepsPanel>
      <StepsPanel
        title='On Windows'
        adornment={
          <span className='text-subtle flex gap-2 font-mono text-[10px] leading-none' aria-hidden='true'>
            <span>—</span>
            <span>□</span>
            <span>✕</span>
          </span>
        }
      >
        <StepList steps={unsignedWindowsSteps} />
        <div className='bg-info/7 text-muted-foreground mt-5.5 flex gap-2.5 rounded-xl px-4 py-3.5 text-sm leading-normal ring-1 ring-info/18 ring-inset'>
          <FaInfoCircle className='text-info mt-0.5 size-4 flex-none' aria-hidden='true' />
          <span>
            On a work machine, your IT team may block unsigned apps. The <InlineCode>.msi</InlineCode> is easier for
            them to approve and deploy.
          </span>
        </div>
      </StepsPanel>
    </div>
  );
}
