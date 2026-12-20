import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import { setTrophiesOpen } from '../state/ui';
import Trophies from './Trophies';

afterEach(() => {
	setTrophiesOpen(false);
	cleanup();
});

it('cycles keyboard focus in both directions and returns it to the opener', async () => {
	render(() => <Trophies />);
	const opener = screen.getByRole('button', { name: /Achievements/ });
	opener.focus();
	fireEvent.click(opener);
	await Promise.resolve();
	const close = screen.getByRole('button', { name: 'Close' });
	expect(close).toHaveFocus();
	fireEvent.keyDown(close, { key: 'Tab' });
	const list = screen.getByRole('list', { name: 'Achievements list' });
	expect(list).toHaveFocus();
	fireEvent.keyDown(list, { key: 'Tab', shiftKey: true });
	expect(close).toHaveFocus();
	fireEvent.keyDown(close, { key: 'Escape' });
	expect(opener).toHaveFocus();
});
