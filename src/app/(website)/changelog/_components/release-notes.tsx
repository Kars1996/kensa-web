import { Markdown } from 'fumadocs-core/content/md';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';

// GitHub adds pasted screenshots as raw <img> tags. rehype-raw keeps the tags.
// rehype-sanitize removes unsafe HTML from pull request text.
const REMARK_PLUGINS = [remarkGfm];
const REHYPE_PLUGINS = [rehypeRaw, rehypeSanitize];

export function ReleaseNotes({ notes }: { notes: string }) {
  return (
    <div className='text-muted-foreground max-w-[680px] text-[16px] leading-[1.65] [&_a]:text-foreground [&_a]:underline [&_a]:decoration-white/25 [&_a]:underline-offset-4 [&_a:hover]:decoration-white/60 [&_code]:rounded-md [&_code]:bg-white/7 [&_code]:px-1.5 [&_code]:py-px [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-[#E4E2DC] [&_h1]:text-foreground [&_h1]:mt-8 [&_h1]:mb-3 [&_h1]:text-[22px] [&_h1]:font-semibold [&_h2]:text-foreground [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-[20px] [&_h2]:font-semibold [&_h3]:text-foreground [&_h3]:mt-7 [&_h3]:mb-2.5 [&_h3]:text-[15px] [&_h3]:font-semibold [&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_img]:ring-1 [&_img]:ring-white/8 [&_li]:pl-1 [&_li]:marker:text-subtle [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-3 [&_strong]:text-foreground [&_ul]:my-3 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5 [&>*:first-child]:mt-0'>
      <Markdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS} remarkRehypeOptions={{ allowDangerousHtml: true }}>
        {notes}
      </Markdown>
    </div>
  );
}
