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
			<div>
				<h1 class="intro-name">Alfred Shaheen</h1>
				<h2 class="intro-title">Junior Software Engineer</h2>
				<p class="role-focus">React · TypeScript · Rails · PostgreSQL</p>
				<p class="intro-tagline">
					I build React interfaces and the APIs behind them. My work includes a community for 100+ members and the ordering
					system for my family’s deli.
				</p>

				<div class="intro-actions">
					<a href="#projects" class="btn">
						View projects
					</a>
					<a href={resume} target="_blank" rel="noopener noreferrer">
						Résumé (PDF)
					</a>
					<A href="/contact">Get in touch</A>
				</div>
				<nav class="section-nav" aria-label="Sections">
					<ul>
						<For each={sections}>
							{(section) => (
								<li>
									<a
										href={`#${section.id}`}
										classList={{ active: props.activeSection === section.id }}
										aria-current={props.activeSection === section.id ? 'true' : undefined}
									>
										<span class="nav-line" />
										{section.label}
									</a>
								</li>
							)}
						</For>
					</ul>
				</nav>

				<button class="palette-hint" onClick={() => setPaletteOpen(true)}>
					or press <kbd>{shortcutLabel}</kbd> to jump anywhere
				</button>
			</div>

			<div class="secret-links">
				<For each={secrets}>
					{(secret) => (
						<A href={secret.href} state={{ found: true }} class="secret-link">
							{secret.label}
						</A>
					)}
				</For>
			</div>

			<Socials />
		</header>
	);
}

export default Intro;
