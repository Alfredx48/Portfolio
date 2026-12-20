import sciClub from '../assets/projects/the-sci-club.webp';
import mardinis from '../assets/projects/mardinis.webp';
import semiGames from '../assets/projects/semi-addicting-games.webp';

// `link` is the main destination (a live site or a demo video) and `linkLabel`
// names it. `source` is optional; a card only shows the links it has.
const projectData = [
	{
		name: 'The SCI Club',
		image: sciClub,
		link: 'https://thesciclub.com',
		linkLabel: 'Live site',
		description:
			'An invite-only community on web, iOS and Android. Members find mentors, talk privately and RSVP to events.',
		tech: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
		study: {
			title: 'Keeping private conversations private',
			challenge:
				'Members need to discover peers without exposing their conversations to everyone in the community. An invitation controls entry, but access still depends on which conversation a member belongs to.',
			steps: [
				{
					label: 'Discover',
					heading: 'Demo mentor · Adaptive sports',
					text: 'A member finds a mentor with a shared interest.',
				},
				{
					label: 'Message',
					heading: 'Direct message · Two participants',
					text: '“Any tips for my first practice?” The conversation is private to the participants.',
				},
				{
					label: 'Check access',
					heading: 'Another member · No access',
					text: 'Membership alone does not grant access to this direct message.',
				},
			],
			design:
				'PostgreSQL row-level security checks access at the database, so hiding a conversation in React is not the privacy boundary. Capacitor brings the web app to iOS and Android. Adjustable text and large tap targets help members navigate on smaller screens.',
		},
	},
	{
		name: "Mardini's Deli Cafe",
		image: mardinis,
		link: 'https://mardinismenlopark.com',
		linkLabel: 'Live site',
		description: 'Pickup ordering, Stripe payments and a live kitchen board for my family’s restaurant in Menlo Park.',
		tech: ['React', 'Ruby on Rails', 'PostgreSQL', 'Stripe'],
		study: {
			title: 'When should the kitchen start cooking?',
			challenge:
				'A customer can pay online or at pickup. The kitchen needs to know when a card order is paid, even if the customer closes the checkout screen.',
			steps: [
				{
					label: 'Cart',
					heading: 'Demo order · Two sandwiches',
					text: 'Example menu price $8 each. The Rails server recalculates the total as $16.',
				},
				{
					label: 'Checkout',
					heading: 'Card payment pending · $16',
					text: 'The order stays off the kitchen board while payment is unconfirmed.',
				},
				{
					label: 'Kitchen',
					heading: 'Paid · Ready to prepare',
					text: 'After payment confirmation the new order appears on the board with an audible alert.',
				},
			],
			design:
				'The server calculates prices instead of trusting the browser total. Card orders wait for payment confirmation. Pay-at-counter orders follow a separate path. Staff can mark an item sold out from the dashboard and manage orders from the Android kitchen app.',
		},
	},
	{
		name: 'Semi-Addicting Games',
		image: semiGames,
		link: 'https://semi-addicting-games.netlify.app',
		linkLabel: 'Live site',
		source: 'https://github.com/Alfredx48/semi-addicting-games',
		description:
			'A 2022 school project rebuilt in 2026 as a 15-game arcade with touch controls, saved scores and online Tic-Tac-Toe.',
		tech: ['React', 'Canvas', 'PeerJS', 'Vitest'],
	},
];

export default projectData;
