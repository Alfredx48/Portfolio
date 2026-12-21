import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import projectData from '../../data/projectData';
import Walkthrough from './Walkthrough';

afterEach(cleanup);
function openTour(slug) {
	const { study } = projectData.find((project) => project.study?.slug === slug);
	render(() => <Walkthrough study={study} />);
}
function click(name) {
	fireEvent.click(screen.getByRole('button', { name }));
}

it('only shows the selected conversation to its participants and resets the viewer', () => {
	openTour('the-sci-club');
	click(/Accessible travel/);
	click('Open chat');
	expect(screen.getByText('You and Sam')).toBeVisible();
	click('Try another account');
	expect(screen.queryByText(/train to the coast/)).not.toBeInTheDocument();
	click('Participant');
	expect(screen.getByText(/train to the coast/)).toBeVisible();
	click('Other member');
	expect(screen.getByText('0 messages returned')).toBeVisible();
	click('Start over');
	click('Open chat');
	expect(screen.getByText('You and Ari')).toBeVisible();
});

it('carries the cart, payment choice and kitchen changes through pickup and resets on replay', () => {
	openTour('mardinis');
	click('Add sandwich');
	click('Choose payment');
	click('At pickup');
	click('Send to kitchen');
	expect(screen.getByText(/Pay at pickup · Ready to prepare/)).toBeVisible();
	click('+5 min');
	click('View tracking');
	expect(screen.getByText('Pickup in 20 min')).toBeVisible();
	click('Mark ready as staff');
	expect(screen.getByText('Pay $24 at the counter.')).toBeVisible();
	click('Start over');
	expect(screen.getByText('$16')).toBeVisible();
	click('Choose payment');
	click('Confirm payment');
	expect(screen.getByText('Paid · Ready to prepare')).toBeVisible();
	click('View tracking');
	expect(screen.getByText('Pickup in 15 min')).toBeVisible();
	click('Mark ready as staff');
	expect(screen.getByText(/Paid online/)).toBeVisible();
});
