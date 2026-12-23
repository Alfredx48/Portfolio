import games from './playgroundData.js';

export const gamePaths = new Set(['/games', ...games.map((game) => game.href)]);
export const pathKey = (path) => path.replace(/\/+$/, '') || '/';

const pages = {
	'/': [
		'Alfred Shaheen | Software Engineer',
		'Explore my work on The SCI Club, online ordering for Mardini’s Deli Cafe and multiplayer games in the browser.',
		'portfolio',
	],
	'/projects/the-sci-club': [
		'The SCI Club | Alfred Shaheen',
		'Follow a member from the home feed to a wheelchair tennis clinic and see how I tested chat privacy and improved PostgreSQL queries.',
		'the-sci-club',
	],
	'/projects/mardinis': [
		"Mardini's Deli Cafe | Alfred Shaheen",
		'Follow an order from menu to pickup and see how I handled Stripe timeouts and duplicate payment confirmations in Rails.',
		'mardinis',
	],
	'/projects/pixel-rally': [
		'Pixel Rally | Alfred Shaheen',
		'See how Pixel Rally keeps two browsers on the same score, combines 28 power-ups and replays goals in slow motion with a three-second buffer.',
		'pixel-rally',
	],
	'/contact': [
		'Contact | Alfred Shaheen',
		'Contact Alfred Shaheen about frontend, backend and full-stack software engineering roles.',
		'contact',
	],
};
export const portfolioPaths = Object.keys(pages);

// Keep the static document and subsequent client-side navigation in sync.
export function updateHead(document, path) {
	const page = Object.hasOwn(pages, path) && pages[path];
	const [title, description, image] =
		page ||
		(gamePaths.has(path)
			? ['Games | Alfred Shaheen', 'Browser games by Alfred Shaheen.', 'portfolio']
			: ['Not found | Alfred Shaheen', 'Page not found.', 'portfolio']);
	const origin = 'https://alfredshaheen.dev';
	const url = origin + path;
	if (!gamePaths.has(path)) document.title = title;
	const canonical = document.querySelector('link[rel="canonical"]');
	if (page) canonical.href = url;
	else canonical.removeAttribute('href');
	const fields = {
		description,
		robots: page ? 'index,follow' : 'noindex',
		'og:title': title,
		'og:description': description,
		'og:url': url,
		'og:image': origin + '/' + image + '.png',
		'og:image:alt': title,
		'twitter:title': title,
		'twitter:description': description,
		'twitter:image': origin + '/' + image + '.png',
	};
	for (const [key, value] of Object.entries(fields)) {
		const attr = key.startsWith('og:') ? 'property' : 'name';
		let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
		if (!tag) {
			tag = document.createElement('meta');
			tag.setAttribute(attr, key);
			document.head.append(tag);
		}
		tag.content = value;
	}
	const person = {
		'@type': 'Person',
		name: 'Alfred Shaheen',
		jobTitle: 'Software Engineer',
		url: origin + '/',
		sameAs: ['https://github.com/Alfredx48', 'https://www.linkedin.com/in/alfredx48/'],
	};
	const data =
		path === '/'
			? person
			: {
					'@type': path === '/contact' ? 'ContactPage' : 'Article',
					headline: title,
					description,
					url,
					author: person,
				};
	document.querySelector('script[type="application/ld+json"]').textContent = page
		? JSON.stringify({ '@context': 'https://schema.org', ...data })
		: '';
}
