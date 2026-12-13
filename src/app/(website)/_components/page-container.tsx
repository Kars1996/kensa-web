import { cn } from '@/lib/utils';

type Props = React.ComponentProps<'div'>;

export function PageContainer({ className, ...props }: Props) {
  return <div className={cn('mx-auto max-w-[1200px] px-[clamp(20px,4cqw,48px)]', className)} {...props} />;
}
