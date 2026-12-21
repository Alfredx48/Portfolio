import kitchen from '../assets/projects/kitchen-demo.webp';
import light from '../assets/projects/club-light.png';
import dark from '../assets/projects/club-dark.png';
import semiGames from '../assets/projects/semi-addicting-games.webp';

// `link` is the main destination (a live site or a demo video) and `linkLabel`
// names it. `source` is optional; a card only shows the links it has.
const projectData = [
	{
		name: 'The SCI Club',
		metrics: [
			['100+', 'members'],
			['87% less time', 'events query in testing'],
		],
		link: 'https://thesciclub.com',
		source: 'https://github.com/Alfredx48/TheSciClub',
		linkLabel: 'Live site',
		description: 'People with spinal cord injuries find mentors, chat and RSVP to events on web, iOS and Android.',
		tech: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
		study: {
			slug: 'the-sci-club',
			title: 'Who can read a conversation?',
			role: 'I contributed onboarding, peer discovery and mentor filters, then worked on the database rules that protect chats.',
			flow: [
				['React client', 'Requests a thread'],
				['PostgreSQL', 'Checks membership'],
				['Row security', 'Returns permitted rows'],
			],
			screenTitle: 'Reading the app on a phone',
			screenNote:
				'Members can change text size, contrast and tap targets. With larger text, the appearance controls wrap onto a second line.',

			screens: [
				{
					src: light,
					alt: 'Display settings in light mode with normal text and controls for contrast and link underlines.',
				},
				{ src: dark, alt: 'The same screen with dark mode and large text selected. The appearance options wrap to fit.' },
			],
			caption: 'Test account · Normal text in light mode and large text in dark mode',
			result:
				'I changed nine chat read rules to check membership once per query instead of once per row. Across 19 test users and 31 tables and functions, the same rows stayed visible before and after the change.',
			benchmark:
				'I also changed how PostgreSQL reuses query plans for private events. On the test system, one events query took 47 ms instead of 364 ms, an 87% reduction. This measures database time for that query.',
			release: 'Web by September 2026 · iOS November 5 · Android December 8, 2026',
			links: [
				{ label: 'App Store', href: 'https://apps.apple.com/us/app/the-sci-club/id6825594961' },
				{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.thesciclub.app' },
				{ label: 'Query measurement', href: 'https://github.com/Alfredx48/TheSciClub/commit/951239b9' },
			],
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
				'PostgreSQL row-level security checks access at the database, so hiding a conversation in React is not the privacy boundary. A member outside a conversation should receive none of its messages, even if they know its ID.',
		},
	},
	{
		name: "Mardini's Deli Cafe",
		metrics: [
			['15s → 5s', 'order refresh interval'],
			['2 ways to pay', 'online or at pickup'],
		],
		link: 'https://mardinismenlopark.com',
		privateSource: true,
		linkLabel: 'Live site',
		description: 'Customers order ahead and track pickup times. My family’s deli manages tickets on a live kitchen board.',
		tech: ['React', 'Ruby on Rails', 'PostgreSQL', 'Stripe'],
		study: {
			slug: 'mardinis',
			title: 'When should the kitchen start cooking?',
			role: 'I built the ordering system for my family’s deli. My work included handling slow Stripe responses and keeping pickup times current.',
			flow: [
				['Rails + PostgreSQL', 'Price the cart'],
				['Stripe + Rails', 'Verify full payment'],
				['Kitchen board', 'Show the paid ticket'],
			],
			screenTitle: 'From checkout to the kitchen',
			screenNote:
				'Staff can see what’s being made, open a ticket and add preparation time. A customer returning to the tracking page gets an immediate status check.',

			screens: [
				{
					src: kitchen,
					alt: 'The kitchen screen shows two orders in preparation, one ready for pickup and a selected paid ticket.',
				},
			],
			caption: 'Kitchen board · Local build with fictional orders',
			release: 'Kitchen screen live since September 27, 2026',
			result:
				'I added timeouts to Stripe calls after stalled lookups occupied all three server threads in a load test. The tracking page retries on its next poll. If the webhook cannot verify payment, it returns a temporary error so Stripe can retry.',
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
				'Rails prices the cart from the menu in PostgreSQL. Pay-at-counter orders go straight to the kitchen. For card orders, the server verifies the full payment before releasing the ticket. I shortened the active tracking refresh interval from 15 seconds to 5 so customers see kitchen updates sooner.',
		},
	},
	{
		name: 'Semi-Addicting Games',
		image: semiGames,
		metrics: [['15 games', 'from a two-game school project']],
		link: 'https://semi-addicting-games.netlify.app',
		linkLabel: 'Live site',
		source: 'https://github.com/Alfredx48/semi-addicting-games',
		description: 'I rebuilt my 2022 school project in 2026 with touch controls, saved scores and online Tic-Tac-Toe.',
		tech: ['React', 'Canvas', 'PeerJS', 'Vitest'],
	},
];

export default projectData;
