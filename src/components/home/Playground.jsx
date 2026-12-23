import { A } from '@solidjs/router';
import { For } from 'solid-js';
import playgroundData from '../../data/playgroundData';
import '../games/hub-link.css';

function GameList(props) {
	return (
		<div class="card-list">
			<For each={props.games}>
				{(game) => (
					<A href={game.href} class="card game-card">
						<span class="game-icon" aria-hidden="true">
							{game.icon}
						</span>
						<span>
							<span class="card-title">
								{game.name}
								<span class="arrow" aria-hidden="true">
									→
								</span>
							</span>
							<span class="game-description">{game.description}</span>
						</span>
					</A>
				)}
			</For>
		</div>
	);
}

function Playground() {
	return (
		<section id="playground" class="section" aria-labelledby="playground-heading">
			<h2 id="playground-heading" class="section-heading">
				Playground
			</h2>
			<GameList games={playgroundData.filter((game) => game.featured)} />
			<details>
				<summary>More games</summary>
				<GameList games={playgroundData.filter((game) => !game.featured)} />
			</details>
			<p class="playground-more">
				<A href="/games">
					All games &amp; stats
					<span class="arrow" aria-hidden="true">
						→
					</span>
				</A>
			</p>
		</section>
	);
}

export default Playground;
