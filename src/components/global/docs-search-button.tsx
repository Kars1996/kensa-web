'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { FaSearch } from 'react-icons/fa';

import { HEADER_ICON_BUTTON } from '@/components/global/mobile-menu';

export function DocsSearchButton() {
  const { enabled, setOpenSearch } = useSearchContext();
  if (!enabled) return null;

  return (
    <button
      type='button'
      onClick={() => setOpenSearch(true)}
      className='text-muted-foreground flex h-9 w-56 max-md:hidden items-center gap-2.5 rounded-[10px] bg-white/[0.04] px-3 text-sm ring-1 ring-white/[0.08] transition-colors hover:bg-white/[0.07]'
    >
      <FaSearch className='size-3 shrink-0' aria-hidden='true' />
      <span className='flex-1 text-left'>Search docs</span>
      <kbd className='rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11.5px]'>⌘K</kbd>
    </button>
  );
}

export function DocsSearchIconButton() {
  const { enabled, setOpenSearch } = useSearchContext();
  if (!enabled) return null;

  return (
    <button type='button' aria-label='Search docs' onClick={() => setOpenSearch(true)} className={HEADER_ICON_BUTTON}>
      <FaSearch className='size-3.5' aria-hidden='true' />
    </button>
  );
}
