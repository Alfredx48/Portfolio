import { cleanup, fireEvent, render, screen, within } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import Projects from './Projects';

afterEach(cleanup);

it('keeps the private conversation and kitchen examples separate from external links', () => {
	render(() => <Projects />);
	const [community, deli] = screen.getAllByRole('article');
	for (const article of [community, deli]) {
		fireEvent.click(within(article).getByText('Engineering case study'));
		expect(within(article).getByText(/Fictional data/)).toBeVisible();
	}
	fireEvent.click(within(community).getByRole('button', { name: 'Check access' }));
	expect(within(community).getByText(/Another member/)).toHaveTextContent('No access');
	expect(within(deli).getByText(/Demo order/)).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Checkout' }));
	expect(within(deli).getByText(/stays off the kitchen board/)).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Kitchen' }));
	expect(within(deli).getByText(/Paid · Ready to prepare/)).toBeVisible();
});
