import { Show } from 'solid-js';
export default function GameNotes(props) {
	return (
		<>
			<Show when={props.canPause}>
				<p class="mg-pause-note" aria-live="polite" aria-atomic="true">
					{props.status === 'paused'
						? 'Paused — cards are hidden and the clock is stopped.'
						: 'Press P to pause or resume. Classic and Drift games also pause when you switch tabs.'}
				</p>
			</Show>
			<Show when={props.mode === 'drift'}>
				<p class="mg-drift-note" aria-live="polite" aria-atomic="true">
					<strong>↝ {props.drifts} drifts</strong> · {3 - (props.misses % 3)} misses until the next shuffle. Matched pairs
					stay anchored; other cards move. Drift has its own best scores.
				</p>
			</Show>
		</>
	);
}
