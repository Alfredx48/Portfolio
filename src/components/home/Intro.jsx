import { A } from '@solidjs/router';
import { For } from 'solid-js';
import { setPaletteOpen, shortcutLabel } from '../../state/ui';
import resume from '../../assets/Resume.pdf';
import Socials from './Socials';

const sections = [
	{ id: 'projects', label: 'Projects' },
	{ id: 'about', label: 'About' },
	{ id: 'playground', label: 'Playground' },
];

// Invisible until the cursor's spotlight passes over them (see .secret-link in home.css).
const secrets = [
	{ href: '/memory-game', label: 'Memory Game' },
	{ href: '/rpc-simulator', label: 'RPC Simulator' },
	{ href: '/tictactoe', label: 'TicTacToe' },
];

function Intro(props) {
	return (
		<header class="intro">
			<div class="topbar">
				<nav class="section-nav" aria-label="Sections">
					<For each={sections}>
						{(section) => (
							<a href={'#' + section.id} aria-current={props.activeSection === section.id ? 'location' : undefined}>
								{section.label}
							</a>
						)}
					</For>
				</nav>
				<div class="secret-links">
					<For each={secrets}>
						{(secret) => (
							<A href={secret.href} state={{ found: true }} class="secret-link" tabindex="-1" aria-hidden="true">
								{secret.label}
							</A>
						)}
					</For>
				</div>
				<button class="palette-hint" aria-label="Open command palette" onClick={() => setPaletteOpen(true)}>
					<kbd>{shortcutLabel}</kbd>
				</button>
				<Socials />
			</div>
			<div id="intro" class="intro-main" tabindex="-1">
				<div>
					<p class="eyebrow">Software Engineer</p>
					<h1 class="intro-name">Alfred Shaheen</h1>
					<p class="role-focus">React · TypeScript · Rails · PostgreSQL</p>
				</div>
				<div>
					<p class="intro-tagline">
						I build web and mobile apps for communities I know, from a spinal cord injury network to my family’s deli.
					</p>
					<div class="intro-actions">
						<a class="btn" href={resume} target="_blank" rel="noopener noreferrer">
							Résumé (PDF) ↗
						</a>
						<A href="/contact">Get in touch →</A>
					</div>
				</div>
			</div>
		</header>
	);
}
export default Intro;
