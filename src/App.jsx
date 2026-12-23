import { gamePaths, pathKey, updateHead } from './data/pages';
import { A, useLocation } from '@solidjs/router';
import { Show, createEffect, onCleanup, onMount } from 'solid-js';
import CommandPalette from './components/CommandPalette';
import FoundMessage from './components/FoundMessage';
import Logo from './components/Logo';
import Trophies from './components/Trophies';
import { unlock } from './state/achievements';
import { setPaletteOpen, setTrophiesOpen, togglePartyMode } from './state/ui';
import { toast } from './utils/toast';

const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];

function App(props) {
	const location = useLocation();
	const isGame = () => gamePaths.has(pathKey(location.pathname));
	createEffect(() => {
		updateHead(document, pathKey(location.pathname));
		if (!isGame()) setTrophiesOpen(false);
	});
	onMount(() => {
		let konamiProgress = 0;

		const handleKeyDown = (e) => {
			const key = e.key.toLowerCase();

			if (key === 'k' && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setTrophiesOpen(false);
				setPaletteOpen((open) => !open);
				return;
			}
			if (key === 'escape') {
				setPaletteOpen(false);
				setTrophiesOpen(false);
				return;
			}

			// ↑ ↑ ↓ ↓ ← → ← → B A
			konamiProgress = key === KONAMI[konamiProgress] ? konamiProgress + 1 : key === KONAMI[0] ? 1 : 0;
			if (konamiProgress === KONAMI.length) {
				konamiProgress = 0;
				unlock('konami', { notify: isGame() });
				const on = togglePartyMode();
				toast(on ? '🎉 Party mode! Enter the code again to stop.' : 'Party over.', 'info');
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		onCleanup(() => window.removeEventListener('keydown', handleKeyDown));
	});

	return (
		<>
			<a class="skip-link" target="_self" href={location.pathname === '/' ? '#intro' : '#main-content'}>
				Skip to main content
			</a>
			<A href="/" class="logo-link" aria-label="Home">
				<Logo />
			</A>
			<FoundMessage />
			<main id="main-content" tabindex="-1">
				{props.children}
			</main>
			<Show when={isGame()}>
				<Trophies />
			</Show>
			<CommandPalette />
		</>
	);
}

export default App;
