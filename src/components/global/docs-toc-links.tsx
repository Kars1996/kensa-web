import { FaGithub, FaRegFlag } from 'react-icons/fa';

import { website } from '@/constants';

export function DocsTocLinks({ path }: { path: string }) {
  return (
    <div className='mt-4 flex flex-col gap-2.5 border-t border-white/[0.07] pt-4 text-[13.5px]'>
      <a
        href={`${website.repoUrl}/blob/main/content/docs/${path}`}
        target='_blank'
        rel='noreferrer'
        className='text-muted-foreground hover:text-foreground inline-flex items-center gap-2'
      >
        <FaGithub className='size-3.5' aria-hidden='true' />
        Edit this page
      </a>
      <a
        href={`${website.repoUrl}/issues/new`}
        target='_blank'
        rel='noreferrer'
        className='text-muted-foreground hover:text-foreground inline-flex items-center gap-2'
      >
        <FaRegFlag className='size-3.5' aria-hidden='true' />
        Report a problem
      </a>
    </div>
  );
}
