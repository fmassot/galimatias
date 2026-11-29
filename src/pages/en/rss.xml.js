import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_TITLE } from '../../consts';
import { stripLangPrefix, useTranslations } from '../../i18n/utils';

export async function GET(context) {
	const t = useTranslations('en');
	const posts = (await getCollection('blog', ({ id }) => id.startsWith('en/'))).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);
	return rss({
		title: `${SITE_TITLE} (EN)`,
		description: t('site.description'),
		site: context.site,
		items: posts.map((post) => ({
			...post.data,
			link: `/en/blog/${stripLangPrefix(post.id, 'en')}/`,
		})),
	});
}
