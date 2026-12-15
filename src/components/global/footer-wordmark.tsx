import { FooterWordmarkCanvas } from '@/components/global/footer-wordmark-canvas';

export function FooterWordmark() {
  return (
    <div aria-hidden='true' className='w-full overflow-hidden'>
      <FooterWordmarkCanvas />
    </div>
  );
}
