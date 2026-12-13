import { notFound } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';

import { DocsCallout } from '@/components/global/docs-callout';
import { DocsLevels } from '@/components/global/docs-levels';
import { DocsTocLinks } from '@/components/global/docs-toc-links';
import { website } from '@/constants';
import { constructMetadata } from '@/lib/custom/meta';
import { source } from '@/lib/source';

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      breadcrumb={{ includeSeparator: true }}
      tableOfContent={{ footer: <DocsTocLinks path={page.path} /> }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX components={{ ...defaultMdxComponents, Callout: DocsCallout, Levels: DocsLevels }} />
      </DocsBody>
      <p className='text-subtle mt-6 font-mono text-[12.5px]'>Updated for {website.version}</p>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = source.getPage(slug);
  if (!page) notFound();

  return constructMetadata({ title: page.data.title, description: page.data.description });
}
