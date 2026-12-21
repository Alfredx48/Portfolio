import homeFeed from '../assets/projects/club-home.webp';
import rsvp from '../assets/projects/club-rsvp.webp';
import filters from '../assets/projects/club-filters.webp';
import mentors from '../assets/projects/club-mentors.webp';
import chat from '../assets/projects/club-chat.webp';
import events from '../assets/projects/club-events.webp';
import menu from '../assets/projects/deli-menu.webp';
import cart from '../assets/projects/deli-cart.webp';
import kitchen from '../assets/projects/deli-kitchen.webp';
import ready from '../assets/projects/deli-ready.webp';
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
			title: 'Finding a first wheelchair tennis clinic',
			role: 'The SCI Club connects 100+ members through events, mentoring and chat. I’m the project’s top contributor by commit count. My work spans mentor search, private messaging and mobile notifications.',
			preview: [homeFeed, events],
			screens: [
				{
					label: 'Home',
					title: 'Discover a clinic in the feed',
					src: homeFeed,
					alt: 'The Home feed shows Ari Demo’s invitation to an Oakland wheelchair tennis clinic and a reply from Jordan Demo about the coaches.',
					text: 'A member sees Ari’s post about a wheelchair tennis clinic. Jordan’s reply says the coaches welcome beginners, so the member opens Events to find out more.',
				},
				{
					label: 'Events',
					title: 'Find a local event',
					src: events,
					alt: 'The Events list shows a wheelchair tennis clinic in Oakland with seven people going and an RSVP button.',
					text: 'The Oakland listing shows the time, location and seven people going. Before signing up, the member wants to know whether they need their own sports chair.',
				},
				{
					label: 'Mentors',
					title: 'Find someone to ask',
					src: mentors,
					alt: 'The Mentors view lists five results with Ari Demo in Oakland first.',
					text: 'The member finds Ari, the author of the post, in the Mentors list. They can also filter by distance to find other mentors nearby.',
					extra: filters,
					extraLabel: 'View peer filters ↗',
				},
				{
					label: 'Chat',
					title: 'Ask about equipment',
					src: chat,
					alt: 'Ari Demo replies in a direct chat that the clinic has loaner chairs.',
					text: 'The member asks Ari privately about borrowing a sports chair. Ari confirms the clinic has loaners. Other members can find Ari without seeing this conversation.',
				},
				{
					label: 'RSVP',
					title: 'Join the clinic',
					src: rsvp,
					alt: 'The wheelchair tennis clinic appears under You’re going, above other upcoming events.',
					text: 'After the member selects Going, the clinic moves to the top of Events. The count goes from seven to eight, and the time and location stay visible.',
				},
			],
			simulation: 'Try the chat permission check',
			designTitle: 'Keeping direct messages private',
			work: [
				[
					'Members',
					'I built mentor filters, updated onboarding and added accessibility details to event listings.',
					'c86057c0',
				],
				[
					'Mobile',
					'I set up iOS and Android release builds and implemented push delivery through Apple and Firebase.',
					'5e8688ca',
				],
				['Performance', 'I batched RSVP lookups and reused event data across cards on the home screen.', 'eab1c023'],
			],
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
			steps: [
				{
					label: 'Discover',
					title: 'Find a mentor',
					text: 'Pick a mentor who shares your interests. Both profiles are visible in the directory.',
					action: 'Open chat',
				},
				{
					label: 'Message',
					title: 'Start a private chat',
					text: 'You and your mentor can read this exchange. What happens if a third club member tries to open the same chat?',
					action: 'Try another account',
				},
				{
					label: 'Check access',
					title: 'Who sees the messages?',
					text: 'Switch between accounts. PostgreSQL checks whether the viewer belongs to this conversation before returning messages.',
				},
			],
			design:
				'The directory helps people find each other. For messages, PostgreSQL checks that the reader belongs to the conversation, even when they request a thread directly by ID.',
		},
	},
	{
		name: "Mardini's Deli Cafe",
		metrics: [
			['15s → 5s', 'order refresh interval'],
			['Group orders', 'one link, one checkout'],
		],
		link: 'https://mardinismenlopark.com',
		privateSource: true,
		linkLabel: 'Live site',
		description: 'Customers order ahead and track pickup times. My family’s deli manages tickets on a live kitchen board.',
		tech: ['React', 'Ruby on Rails', 'PostgreSQL', 'Stripe'],
		study: {
			slug: 'mardinis',
			title: 'Two sandwiches, from order to pickup',
			role: 'I built online ordering for my family’s deli. Customers order on their phones, the kitchen works from a live ticket board, and both sides see when an order is ready.',
			preview: [kitchen],
			groupOrdering: 'For office lunches, the organizer shares a link and can set a deadline and a spending limit per person. Each person adds their own items with their name attached. The organizer checks out once and the kitchen gets a single ticket.',
			screens: [
				{
					label: 'Menu',
					title: 'Choose lunch',
					src: menu,
					alt: 'Mobile pickup menu showing the estimated wait, category links and falafel sandwich.',
					text: 'A customer checks the 15-minute pickup estimate and picks a falafel sandwich from the menu.',
				},
				{
					label: 'Order',
					title: 'Keep the sauce on the side',
					src: cart,
					alt: 'The sandwich order has a quantity of two, a $16 subtotal and the note “Sauce on the side”.',
					text: 'The customer orders two sandwiches, adds a kitchen note and pays online. Rails recalculates the price from the menu before charging the card.',
				},
				{
					label: 'Kitchen',
					title: 'Prepare ticket #101',
					src: kitchen,
					wide: true,
					alt: 'Paid ticket #101 shows two falafel sandwiches, the sauce request, time controls and a Ready button.',
					text: 'Staff see the payment status and the exact request on the ticket. They can add time if the kitchen is busy or tap Ready when the food is packed.',
				},
				{
					label: 'Pickup',
					title: 'Know when to walk in',
					src: ready,
					alt: 'The order tracker for #101 highlights Ready and shows both sandwiches and the original note.',
					text: 'The customer sees Ready on the same order, with the instructions and payment confirmed. Staff can match the order number at the counter.',
				},
			],
			tracking:
				'I cut the refresh interval on the active tracking page from 15 seconds to 5. When a customer reopens the page, it checks immediately so they can see a changed pickup time.',
			simulation: 'Compare online payment with paying at pickup',
			designTitle: 'When to send a ticket to the kitchen',
			release: 'Kitchen screen live since September 27, 2026',
			result:
				'In a load test, slow Stripe requests tied up all three server threads. I added timeouts so the server could keep handling orders. If payment verification times out, the webhook returns a temporary error and Stripe can retry.',
			steps: [
				{
					label: 'Cart',
					title: 'Build a pickup order',
					text: 'Change the quantity to see the subtotal. At checkout, Rails calculates the price again from the menu in PostgreSQL.',
					action: 'Choose payment',
				},
				{ label: 'Checkout', title: 'Choose how to pay', action: 'Confirm payment' },
				{
					label: 'Kitchen',
					title: 'Run the kitchen',
					text: 'Staff can add prep time to a ticket. Try adding five minutes, then check what the customer sees.',
					action: 'View tracking',
				},
				{
					label: 'Pickup',
					title: 'Follow the order',
					text: 'The tracking page checks every five seconds while active and immediately when reopened. Mark the ticket ready to see the customer update.',
				},
			],
			design:
				'A customer can close the browser right after paying. I made the Rails server verify the full amount with Stripe before sending a card order to the kitchen. Orders marked for payment at pickup go straight through.',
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
