'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

type Props = {
  items: { id: string; title: string }[];
};

export function TocNav({ items }: Props) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    for (const item of items) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      {items.map((item, index) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={cn(
            'flex gap-2.5 rounded-lg px-2.5 py-1.5 text-[13.5px] transition-colors',
            activeId === item.id ? 'text-foreground bg-white/6' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className='text-subtle w-[18px] font-mono'>{index + 1}</span>
          {item.title}
        </a>
      ))}
    </>
  );
}
