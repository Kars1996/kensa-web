const LINES = Array.from({ length: 419 }, (_, i) => i + 1).join('\n');

export function LineGutter() {
  return (
    <div
      aria-hidden='true'
      className='engraved pointer-events-none absolute [--lip:#ffffff24] inset-y-0 left-0 z-[4] w-14 overflow-hidden border-r border-black/45 pt-24 pr-4 text-right font-mono text-[11px] leading-6 whitespace-pre shadow-[1px_0_0_#ffffff0f] select-none max-[899px]:hidden'
    >
      {LINES}
    </div>
  );
}
