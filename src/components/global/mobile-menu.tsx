'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Popover } from 'radix-ui';
import { FaBars, FaTimes } from 'react-icons/fa';

import { cn } from '@/lib/utils';

import { website } from '@/constants';

type Props = {
  links: readonly { label: string; href: string }[];
  secondaryLinks: readonly { label: string; href: string }[];
};

export const HEADER_ICON_BUTTON =
  'inline-flex size-11 flex-none items-center justify-center rounded-[12px] text-foreground transition-colors hover:bg-white/6';

const ITEM = 'block w-full rounded-[10px] px-3.5 py-3 text-left text-[17px] transition-colors hover:bg-white/7';
const EMAIL = `mailto:?subject=${encodeURIComponent('Kensa download')}&body=${encodeURIComponent(`${website.url}/download`)}`;

export function MobileMenu({ links, secondaryLinks }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}/download`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label={open ? 'Close menu' : 'Open menu'}
        className={cn(HEADER_ICON_BUTTON, '-mr-2.5 min-[900px]:hidden')}
      >
        {open ? <FaTimes className='size-[18px]' /> : <FaBars className='size-[18px]' />}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align='end'
          sideOffset={8}
          collisionPadding={12}
          className='plate data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 data-[state=open]:zoom-in-97 data-[state=closed]:zoom-out-97 data-[state=open]:slide-in-from-top-1.5 data-[state=closed]:slide-out-to-top-1.5 ease-kensa z-50 max-h-(--radix-popover-content-available-height) w-[calc(100vw-24px)] origin-(--radix-popover-content-transform-origin) overflow-y-auto p-2 duration-250 min-[900px]:hidden'
        >
          <nav aria-label='Main'>
            {[...links, ...secondaryLinks].map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className={ITEM}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className='text-muted-foreground mt-2 border-t border-black/40 pt-2 shadow-[inset_0_1px_0_#ffffff12]'>
            <a href={EMAIL} className={ITEM}>
              Email me the download link
            </a>
            <button type='button' onClick={copyLink} className={ITEM}>
              {copied ? 'Copied' : 'Copy the download link'}
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
