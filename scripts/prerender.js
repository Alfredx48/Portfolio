import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'vite';
import { JSDOM } from 'jsdom';
import { gamePaths, portfolioPaths, updateHead } from '../src/data/pages.js';

await build({ build: { ssr: 'scripts/studies.jsx', outDir: 'dist/.ssr' } });
const { renderStudy } = await import('../dist/.ssr/studies.js');
const template = readFileSync('dist/index.html', 'utf8');
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'));
for (const path of [...portfolioPaths, ...gamePaths, '/404']) {
	const dom = new JSDOM(template);
	const { document } = dom.window;
	updateHead(document, path);
	if (gamePaths.has(path)) document.title = 'Games | Alfred Shaheen';
	if (path.startsWith('/projects/')) {
		document.querySelector('#root').innerHTML = renderStudy(path);
		if (!document.querySelector('.study')) throw new Error('Unknown study ' + path);
		for (const css of manifest['src/components/home/StudyPage.jsx'].css) {
			const link = document.createElement('link');
			link.rel = 'stylesheet';
			link.href = '/' + css;
			document.head.append(link);
		}
	}
	const dir = path === '/404' || path === '/' ? 'dist' : 'dist' + path;
	mkdirSync(dir, { recursive: true });
	writeFileSync(dir + (path === '/404' ? '/404.html' : '/index.html'), dom.serialize());
	dom.window.close();
}
writeFileSync(
	'dist/sitemap.xml',
	`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${portfolioPaths.map((path) => `  <url><loc>https://alfredshaheen.dev${path}</loc></url>`).join('\n')}
</urlset>\n`
);
rmSync('dist/.ssr', { recursive: true });
