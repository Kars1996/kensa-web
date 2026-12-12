const LINES = Array.from({ length: 419 }, (_, i) => i + 1).join('\n');

export function LineGutter() {
  return (
    <div
      aria-hidden='true'
      className='absolute top-0 bottom-0 left-0 z-[4] w-14 overflow-hidden bg-white/[0.012] pt-[30px] pr-3.5 text-right font-mono text-[11px] leading-6 whitespace-pre text-[#3A3A36] shadow-[inset_-1px_0_0_rgb(255_255_255/0.05)] select-none max-[899px]:hidden'
    >
      {LINES}
    </div>
  );
}
