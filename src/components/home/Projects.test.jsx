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
		expect(screen.getByLabelText('Technologies')).toBeVisible();
		expect(screen.queryByText(/Interactive simulation/)).not.toBeInTheDocument();
		const decisions = screen.getByRole('region', { name: 'Engineering decisions' });
		const tour = screen.getByRole('region', { name: 'Product walkthrough' });
		expect(decisions.compareDocumentPosition(tour) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
		const jump = screen.getByRole('link', { name: /Jump to app screenshots/ });
		expect(document.querySelector(jump.hash)).toBeVisible();
		return screen.getByRole('article');
	}
	const community = await open(0);
	for (const link of within(community).getByRole('region', { name: 'Engineering decisions' }).querySelectorAll('a')) {
		expect(link.textContent).not.toContain('↗');
	}
	fireEvent.click(within(community).getByRole('button', { name: 'Chat' }));
	expect(within(community).getByText(/without seeing this conversation/)).toBeVisible();
	expect(within(community).getByText(/Only participants/)).toBeVisible();
	expect(within(community).getByRole('link', { name: /Read policies/ })).toHaveAttribute(
		'href',
		'https://github.com/Alfredx48/TheSciClub/commit/9e2be9af'
	);
	fireEvent.click(screen.getAllByText('← All projects')[0]);
	await screen.findByText('Projects');
	const deli = await open(1);
	expect(within(deli).getByText('Private repository')).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Checkout' }));
	expect(within(deli).getByText(/Keep the ticket off the board/)).toBeVisible();
	fireEvent.click(within(deli).getByRole('button', { name: 'Kitchen' }));
	expect(within(deli).getByRole('img', { name: /Paid ticket #101/ })).toBeVisible();
	expect(within(deli).queryByRole('link', { name: 'Source' })).not.toBeInTheDocument();
});
