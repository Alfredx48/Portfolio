import { expect, it } from 'vitest';
import { pathKey, updateHead } from './pages';

it('updates canonical URLs and preview cards when navigating between portfolio and missing pages', () => {
	const doc = document.implementation.createHTMLDocument();
	doc.head.innerHTML = '<link rel="canonical"><script type="application/ld+json"></script>';
	for (const path of [
		'/projects/the-sci-club',
		'/projects/mardinis',
		'/projects/pixel-rally',
		'/contact',
		'/unknown',
		'/',
	]) {
		updateHead(doc, pathKey(path + '/'));
		const canonical = doc.querySelector('link[rel="canonical"]');
		if (path === '/unknown') {
			expect(canonical.hasAttribute('href')).toBe(false);
			expect(doc.querySelector('[name="robots"]').content).toBe('noindex');
			continue;
		}
		expect(canonical.href).toBe('https://alfredshaheen.dev' + path);
		expect(doc.querySelector('[property="og:url"]').content).toBe(canonical.href);
		expect(doc.querySelector('[name="twitter:image"]').content).toBe(
			'https://alfredshaheen.dev/' + (path.split('/').pop() || 'portfolio') + '.png'
		);
		expect(JSON.parse(doc.querySelector('script').textContent).url).toBe(canonical.href);
		expect(doc.querySelector('[name="robots"]').content).toBe('index,follow');
	}
});
