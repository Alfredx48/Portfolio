import { cleanup, fireEvent, render, screen, within } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import projectData from '../../data/projectData';
import ProductTour from './ProductTour';
import Engineering from './Engineering';

afterEach(cleanup);
function openTour(slug) {
	const project = projectData.find((project) => project.study?.slug === slug);
	render(() => (
		<>
			<ProductTour screens={project.study.screens} />
			<Engineering project={project} />
		</>
	));
	return within(screen.getByRole('region', { name: 'Product walkthrough' }));
}
function click(name) {
	fireEvent.click(screen.getByRole('button', { name }));
}

it('keeps the private thread out of the directory, documents the access checks and resets the tour', () => {
	const tour = openTour('the-sci-club');
	click('Filters');
	expect(tour.getByRole('img', { name: /six matches/ })).toBeVisible();
	click('Mentors');
	expect(tour.getByRole('img', { name: /five mentors/ })).toBeVisible();
	expect(tour.queryByText(/loaner chairs/)).not.toBeInTheDocument();
	click('Chat');
	expect(tour.getByRole('img', { name: /loaner chairs/ })).toBeVisible();
	expect(screen.getByText('public.is_thread_member(thread_id)')).toBeVisible();
	expect(screen.getByText(/select public.my_thread_ids/)).toBeVisible();
	expect(screen.getByText(/deliberately overpermissive/)).toHaveTextContent('19 test users and 31 tables and functions');
	click('RSVP');
	expect(tour.queryByRole('img', { name: /loaner chairs/ })).not.toBeInTheDocument();
	click(/Start over/);
	expect(tour.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-pressed', 'true');
	expect(tour.getByRole('img', { name: /Home feed/ })).toBeVisible();
});

it('carries the order through checkout and pickup and distinguishes payment and retry paths on replay', () => {
	const tour = openTour('mardinis');
	click('Order');
	expect(tour.getByRole('img', { name: /\$16 subtotal/ })).toBeVisible();
	click('Checkout');
	expect(tour.getByRole('img', { name: /two sandwiches/ })).toBeVisible();
	const path = (label) => screen.getByText(label, { selector: 'dt' }).nextElementSibling;
	expect(path('Pay at pickup')).toHaveTextContent('Staff collect payment at pickup');
	expect(path('Card pending')).toHaveTextContent('off the board');
	expect(path('Stripe times out')).toHaveTextContent('HTTP 503');
	expect(path('Card confirmed')).toHaveTextContent('verifies the full amount');
	click('Kitchen');
	expect(tour.getByRole('img', { name: /Paid ticket #101/ })).toBeVisible();
	click('Pickup');
	expect(tour.getByRole('img', { name: /#101 highlights Ready/ })).toBeVisible();
	expect(tour.queryByRole('button', { name: /Mark ready/ })).not.toBeInTheDocument();
	click(/Start over/);
	expect(tour.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-pressed', 'true');
	click('Order');
	expect(tour.getByText(/\$16/)).toBeVisible();
	expect(screen.getByRole('img', { name: /three fictional diners/ })).toBeVisible();
});
