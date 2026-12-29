export function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className='rounded-md text-code bg-white/7 px-1.5 py-px font-mono text-[0.9em]'>{children}</code>;
}
