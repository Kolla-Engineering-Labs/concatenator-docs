import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.kolla-engineering-labs.dev',
  integrations: [
    starlight({
      title: 'Concatenator',
      description: 'Local-first LLM context packaging with hash-verified bidirectional extraction.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Kolla-Engineering-Labs/concatenator',
        },
      ],
      sidebar: [
        {
          label: 'Start Here',
          items: [
            { slug: 'start/why-concatenator' },
            { slug: 'start/quick-start' },
            { slug: 'start/browser-workbench' },
            { slug: 'start/installation' },
            {
              label: 'Launch Live Workbench ↗',
              link: 'https://concatenator.kolla-engineering-labs.dev',
              attrs: { target: '_blank', rel: 'noopener' },
            },
          ],
        },
        {
          label: 'Core Workflows',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Security & Architecture',
          items: [{ autogenerate: { directory: 'architecture' } }],
        },
        {
          label: 'Comparisons',
          items: [
            { slug: 'comparisons/overview' },
            { slug: 'comparisons/repomix' },
            { slug: 'comparisons/gitingest' },
            { slug: 'comparisons/repo-prompt' },
            { slug: 'comparisons/code2prompt' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { slug: 'reference/cli' },
            { slug: 'reference/faq' },
            { slug: 'reference/open-core-licensing' },
          ],
        },
      ],
    }),
  ],
});
