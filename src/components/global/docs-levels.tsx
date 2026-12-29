const LEVELS = [
  {
    label: 'Review closely',
    color: '#FF8156',
    text: 'The file goes to the top of the review and the merge request gets a dot in the inbox and the menu bar.'
  },
  {
    label: 'Heads-up',
    color: '#F2B46B',
    text: 'The file is marked with its reason but stays where it is. Good for things worth a glance.'
  },
  {
    label: 'Blocks merge',
    color: '#F28B9B',
    text: "Kensa shows the merge request as not ready until the flagged files are marked viewed. It doesn't change merge rules on GitLab or GitHub."
  }
] as const;

export function DocsLevels() {
  return (
    <div className='my-4'>
      {LEVELS.map((level) => (
        <div
          key={level.label}
          className='flex items-start gap-4 py-4 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)]'
        >
          <div className='w-[150px] shrink-0'>
            <span
              className='inline-flex h-6 items-center gap-1.5 rounded-[7px] px-[9px] text-[12.5px] font-medium whitespace-nowrap'
              style={{
                color: level.color,
                background: `color-mix(in srgb, ${level.color} 13%, transparent)`
              }}
            >
              <span className='size-1.5 rounded-full bg-current' />
              {level.label}
            </span>
          </div>
          <span className='text-muted-foreground text-[15px] leading-[1.6]'>{level.text}</span>
        </div>
      ))}
    </div>
  );
}
