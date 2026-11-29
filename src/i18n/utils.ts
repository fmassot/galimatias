export type Lang = 'fr' | 'en';

export const DEFAULT_LANG: Lang = 'fr';

export const ui = {
	fr: {
		'site.description':
			"Ingénierie, politique, IA et autres digressions — avec rigueur et sans trop se prendre au sérieux.",
		'nav.home': 'Accueil',
		'nav.blog': 'Articles',
		'nav.about': 'À propos',
		'post.updated': 'Mis à jour le',
		'blog.empty': 'Premier article en cours de rédaction.',
	},
	en: {
		'site.description':
			'Software engineering, AI, politics, and other musings — aiming for clarity despite the name.',
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.about': 'About',
		'post.updated': 'Last updated on',
		'blog.empty': 'First post coming soon.',
	},
} as const;

export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	if (first === 'en') return 'en';
	return DEFAULT_LANG;
}

export function useTranslations(lang: Lang) {
	return function t(key: keyof (typeof ui)[typeof DEFAULT_LANG]) {
		return ui[lang][key] ?? ui[DEFAULT_LANG][key];
	};
}

export function getSwitchLangPath(pathname: string, currentLang: Lang): string {
	const clean = pathname.replace(/\/+$/, '') || '/';
	if (currentLang === 'fr') {
		return clean === '/' ? '/en/' : `/en${clean}`;
	}
	const stripped = clean.replace(/^\/en(\/|$)/, '/');
	return stripped === '' ? '/' : stripped;
}

export function stripLangPrefix(id: string, lang: Lang): string {
	return id.startsWith(`${lang}/`) ? id.slice(lang.length + 1) : id;
}
