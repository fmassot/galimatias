// @ts-check

import { satteri } from '@astrojs/markdown-satteri';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

/**
 * Open external Markdown links in a new tab with safe rel attributes.
 */
const externalLinksPlugin = {
	name: 'external-links',
	element: {
		filter: ['a'],
		/**
		 * @param {any} node
		 * @param {any} ctx
		 */
		visit(node, ctx) {
			const href = node.properties?.href;
			if (
				typeof href === 'string' &&
				/^https?:\/\//i.test(href) &&
				!/^https?:\/\/(www\.)?galimatias\.fr(\/|$)/i.test(href)
			) {
				ctx.setProperty(node, 'target', '_blank');
				ctx.setProperty(node, 'rel', 'noopener noreferrer');
			}
		},
	},
};

// https://astro.build/config
export default defineConfig({
	site: 'https://galimatias.fr',
	i18n: {
		defaultLocale: 'fr',
		locales: ['fr', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	markdown: {
		processor: satteri({
			hastPlugins: [externalLinksPlugin],
		}),
	},
	integrations: [mdx(), sitemap()],
});
