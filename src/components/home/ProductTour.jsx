import { createSignal, For, Show } from 'solid-js';

export default function ProductTour(props) {
	const [index, setIndex] = createSignal(0);
	const current = () => props.screens[index()];
	const next = () => (index() + 1) % props.screens.length;

	return (
		<section class="product-tour" aria-label="Product walkthrough">
			<div class="screen-picker" role="group" aria-label="Choose a screen">
				<For each={props.screens}>
					{(screen, i) => (
						<button aria-pressed={index() === i()} onClick={() => setIndex(i())}>
							<span aria-hidden="true">0{i() + 1}</span>
							{screen.label}
						</button>
					)}
				</For>
			</div>
			<div class="product-view" classList={{ 'wide-screen': current().wide }}>
				<a href={current().src} target="_blank" rel="noopener noreferrer" class="screen-link">
					<img
						src={current().src}
						alt={current().alt}
						width={current().wide ? 1100 : 624}
						height={current().wide ? 675 : 1280}
					/>
					<span>Open full size ↗</span>
				</a>
				<div class="screen-story">
					<div aria-live="polite" aria-atomic="true">
						<h3>{current().title}</h3>
						<p>{current().text}</p>
						<Show when={current().extra}>
							<a href={current().extra} target="_blank" rel="noopener noreferrer">
								{current().extraLabel}
							</a>
						</Show>
					</div>
					<button onClick={() => setIndex(next())}>
						{next() ? 'Next · ' + props.screens[next()].label + ' →' : 'Start over ↺'}
					</button>
				</div>
			</div>
		</section>
	);
}
