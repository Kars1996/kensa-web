import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';

import { getDocsIcon } from '@/components/global/docs-icons';

const docs = defineDocs({ dir: 'content/docs' });

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: [
    {
      name: 'kensa:docs-icons',
      transformPageTree: {
        file(node, filePath) {
          node.icon = getDocsIcon(filePath ?? '');
          return node;
        }
      }
    }
  ]
});
