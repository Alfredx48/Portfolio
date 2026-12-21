import { MemoryRouter, Route } from '@solidjs/router';
import { cleanup, fireEvent, render, screen, within } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import Projects from './Projects';
import StudyPage from './StudyPage';

afterEach(cleanup);

it('keeps the private conversation and kitchen examples separate from external links', async () => {
	render(() => (
		<MemoryRouter>
			<Route path="/" component={Projects} />
			<Route path="/projects/:slug" component={StudyPage} />
		</MemoryRouter>
	));
	async function open(index) {
		const card = screen.getAllByRole('article')[index];
		fireEvent.click(within(card).getByText('Engineering case study'));
		expect(await screen.findByText(/Screenshots from a local build/)).toBeVisible();
		fireEvent.click(screen.getByText(/· Simulation$/));
		expect(screen.getByText(/Interactive simulation · Fictional data/)).toBeVisible();
		return screen.getByRole('figure');
	}
	const community = await open(0);
	fireEvent.click(within(community).getByRole('button', { name: 'Check access' }));
	expect(within(community).getByText(/Another member/)).toHaveTextContent('No access');
	fireEvent.click(screen.getAllByText('← All projects')[0]);
	await screen.findByText('Projects');
	const deli = await open(1);
	expect(within(deli).getByText(/Demo order/)).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Checkout' }));
	expect(within(deli).getByText(/stays off the kitchen board/)).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Kitchen' }));
	expect(within(deli).getByText(/Paid · Ready to prepare/)).toBeVisible();
});
