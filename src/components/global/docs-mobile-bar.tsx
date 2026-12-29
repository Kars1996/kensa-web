'use client';

import Link from 'next/link';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import { FaColumns } from 'react-icons/fa';

import { DocsSearchIconButton } from '@/components/global/docs-search-button';
import { KensaLogo } from '@/components/global/kensa-logo';
import { HEADER_ICON_BUTTON } from '@/components/global/mobile-menu';

type Props = {
  menu: React.ReactNode;
};

export function DocsMobileBar({ menu }: Props) {
  const { slots } = useDocsLayout();

  return (
    <header
      id='nd-subnav'
      className='sticky top-(--fd-docs-row-1) z-30 [grid-area:header] flex h-(--fd-header-height) items-center bg-background/85 gap-1 px-5 shadow-[inset_0_-1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl md:hidden'
    >
      <Link href='/' aria-label='Kensa home' className='mr-auto'>
        <KensaLogo />
      </Link>
      <DocsSearchIconButton />
      <slots.sidebar.trigger aria-label='Open docs navigation' className={HEADER_ICON_BUTTON}>
        <FaColumns className='size-3.5' aria-hidden='true' />
      </slots.sidebar.trigger>
      {menu}
    </header>
  );
}
