type Props = {
  title: string;
  children?: React.ReactNode;
};

export function SectionIntro({ title, children }: Props) {
  return (
    <div className='mb-7 flex flex-col gap-3.5'>
      <h2 className='text-[clamp(28px,3.4cqw,40px)] leading-[1.1] font-semibold tracking-[-0.03em]'>{title}</h2>
      {children ? <p className='text-muted-foreground max-w-[640px] text-[16.5px] leading-[1.6]'>{children}</p> : null}
    </div>
  );
}
