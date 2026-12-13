import { SiteFooter } from '@/components/global/site-footer';
import { SiteHeader } from '@/components/global/site-header';

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className='bg-background text-foreground @container min-h-screen'>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
