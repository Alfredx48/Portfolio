import { onCleanup } from 'solid-js';

// Both overlays have native controls and a scrollable list. Keep the list reachable.
export function modalFocus(dialog) {
	const opener = document.activeElement;
	const cycle = (event) => {
		if (event.key !== 'Tab') return;
		const stops = [...dialog.querySelectorAll('input, button:not(:disabled), [tabindex="0"]')];
		const current = stops.indexOf(document.activeElement);
		const next = current + (event.shiftKey ? -1 : 1);
		event.preventDefault();
		stops[(next + stops.length) % stops.length]?.focus();
	};
	dialog.addEventListener('keydown', cycle);
	onCleanup(() => {
		dialog.removeEventListener('keydown', cycle);
		if (opener?.isConnected) opener.focus({ preventScroll: true });
	});
}
