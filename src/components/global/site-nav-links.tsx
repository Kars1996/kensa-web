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
    <nav aria-label='Main' className='flex gap-1 text-[15px] max-[899px]:hidden'>
      {links.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'hover:text-foreground rounded-[9px] px-3 py-2 transition-colors duration-200 hover:bg-white/6',
              active ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
