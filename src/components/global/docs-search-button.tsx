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
      className='text-muted-foreground flex h-9 w-56 max-md:hidden items-center gap-2.5 bg-well hover:text-foreground rounded-[10px] px-3 text-sm shadow-[inset_0_1px_4px_#000c,0_1px_0_#ffffff1c] transition-colors'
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
