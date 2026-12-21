import { MemoryRouter, Route } from '@solidjs/router';
import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library';
import { afterEach, expect, it, vi } from 'vitest';
import Contact from './Contact';

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

it('copies the mailto destination and gives a manual fallback if clipboard access is blocked', async () => {
	const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('blocked'));
	vi.stubGlobal('navigator', { clipboard: { writeText } });
	render(() => (
		<MemoryRouter>
			<Route path="/" component={Contact} />
		</MemoryRouter>
	));
	const address = screen.getByRole('link', { name: /@/ });
	expect(address).toHaveAttribute('href', 'mailto:' + address.textContent);
	const copy = screen.getByRole('button', { name: 'Copy email' });
	fireEvent.click(copy);
	expect(writeText).toHaveBeenCalledWith(address.textContent);
	expect(await screen.findByText('Email address copied.')).toBeVisible();
	fireEvent.click(copy);
	expect(await screen.findByText(/copy it manually/)).toBeVisible();
});
