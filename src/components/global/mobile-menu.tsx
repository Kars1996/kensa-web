'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { FaArrowRight, FaBars, FaEnvelope, FaLink, FaTimes } from 'react-icons/fa';

import { AsciiField } from '@/components/global/ascii-field';
import { KensaButton } from '@/components/global/kensa-button';
import { KensaLogo } from '@/components/global/kensa-logo';
import { website } from '@/constants';
import { cn } from '@/lib/utils';

type Props = {
  links: readonly { label: string; href: string }[];
  secondaryLinks: readonly { label: string; href: string }[];
};

export const HEADER_ICON_BUTTON =
  'inline-flex size-9 items-center justify-center rounded-xl bg-linear-to-b from-white/[0.09] to-white/[0.04] text-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_0_0_1px_rgb(255_255_255/0.12)]';

export function MobileMenu({ links, secondaryLinks }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const copyLink = useCallback(async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/download`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, []);

  return (
    <>
      <button
        type='button'
        aria-label='Open menu'
        onClick={() => setOpen(true)}
        className={cn(HEADER_ICON_BUTTON, 'min-[901px]:hidden')}
      >
        <FaBars className='size-4' />
      </button>
      {open && (
        <div role='dialog' aria-modal='true' aria-label='Menu' className='bg-background fixed inset-0 z-50 overflow-hidden'>
          <div
            aria-hidden='true'
            className='absolute inset-0 [mask-image:linear-gradient(180deg,#000_0%,transparent_60%)]'
          >
            <AsciiField strength={0.5} />
            <div className='absolute inset-x-0 top-0 h-16 bg-linear-to-b from-background to-transparent' />
            <div className='absolute inset-x-0 bottom-0 h-[120px] bg-linear-to-b from-transparent to-background to-85%' />
          </div>
          <div className='relative z-[1] flex h-full flex-col'>
            <div className='flex items-center gap-2.5 px-5 py-3.5'>
              <Link href='/' aria-label='Kensa home' onClick={close}>
                <KensaLogo />
              </Link>
              <span className='flex-1' />
              <button type='button' aria-label='Close menu' onClick={close} className={HEADER_ICON_BUTTON}>
                <FaTimes className='size-4' />
              </button>
            </div>
            <nav aria-label='Main' className='flex flex-col px-5 pt-7'>
              {links.map((link, i) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={close}
                  className='text-foreground flex min-h-16 items-center justify-between text-[30px] font-semibold tracking-[-0.03em] shadow-[inset_0_-1px_0_rgb(255_255_255/0.07)]'
                >
                  <span className='flex items-baseline gap-3.5'>
                    <span className='text-subtle font-mono text-xs font-normal'>{String(i + 1).padStart(2, '0')}</span>
                    {link.label}
                  </span>
                  <FaArrowRight className='text-subtle size-4 flex-none' />
                </Link>
              ))}
            </nav>
            <div className='flex gap-5 px-5 pt-5 text-[15px]'>
              {secondaryLinks.map((link) => (
                <Link key={link.label} href={link.href} onClick={close} className='text-muted-foreground'>
                  {link.label}
                </Link>
              ))}
            </div>
            <div className='flex-1' />
            <div className='flex flex-col gap-2.5 bg-linear-to-b from-transparent to-background to-30% p-5'>
              <span className='text-subtle text-center text-[13.5px]'>
                Kensa is a desktop app. Send yourself the link, or grab it on your computer.
              </span>
              <KensaButton
                variant='primary'
                href={`mailto:?subject=${encodeURIComponent('Kensa download')}&body=${encodeURIComponent(`${website.url}/download`)}`}
                icon={<FaEnvelope />}
                className='w-full justify-center'
              >
                Email me the download link
              </KensaButton>
              <KensaButton
                variant='solid'
                size='md'
                onClick={copyLink}
                icon={<FaLink />}
                className='w-full justify-center'
              >
                {copied ? 'Copied' : 'Copy link'}
              </KensaButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
