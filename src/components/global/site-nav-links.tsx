'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

type Props = {
  links: readonly { label: string; href: string }[];
};

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNavLinks({ links }: Props) {
  const pathname = usePathname();

  return (
    <nav aria-label='Main' className='flex gap-6 text-sm max-[900px]:hidden'>
      {links.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative py-2',
              active ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground transition-colors'
            )}
          >
            {link.label}
            {active ? (
              <span
                aria-hidden='true'
                className='absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[linear-gradient(90deg,#B16CEA,#FF5E69_60%,#FFA84B)]'
              />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
