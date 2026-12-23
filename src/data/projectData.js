import homeFeed from '../assets/projects/club-home.webp';
import rsvp from '../assets/projects/club-rsvp.webp';
import filters from '../assets/projects/club-filters.webp';
import mentors from '../assets/projects/club-mentors.webp';
import chat from '../assets/projects/club-chat.webp';
import events from '../assets/projects/club-events.webp';
import checkout from '../assets/projects/deli-checkout.webp';
import group from '../assets/projects/deli-group.webp';
import menu from '../assets/projects/deli-menu.webp';
import cart from '../assets/projects/deli-cart.webp';
import kitchen from '../assets/projects/deli-kitchen.webp';
import ready from '../assets/projects/deli-ready.webp';
import arcadeHome from '../assets/projects/semi-addicting-games.webp';
import rallyCourt from '../assets/projects/rally-court.webp';
import rallySetup from '../assets/projects/rally-setup.webp';
import rallyReplay from '../assets/projects/rally-replay.webp';

const arcade = 'https://semi-addicting-games.netlify.app';
const arcadeSource = 'https://github.com/Alfredx48/semi-addicting-games';

// `link` is the main destination (a live site or a demo video) and `linkLabel`
// names it. `source` is optional; a card only shows the links it has.
const projectData = [
	{
		name: 'The SCI Club',
		metrics: [
			['100+', 'members'],
			['54 → 0.4 ms', 'local chat query · 1,000 messages'],
		],
		link: 'https://thesciclub.com',
		source: 'https://github.com/Alfredx48/TheSciClub',
		linkLabel: 'Live site',
		description: 'People with spinal cord injuries find mentors, chat and RSVP to events on web, iOS and Android.',
		tech: ['React', 'TypeScript', 'Supabase', 'Capacitor'],
		study: {
			slug: 'the-sci-club',
			title: 'Finding a first wheelchair tennis clinic',
			role: 'I built private messaging, worked on peer discovery and set up mobile releases for a spinal cord injury community. I’m the top contributor by commit count.',
			ai: 'I used Claude to help group recurring events. Each occurrence had its own URL, so we tried matching similar titles. Checking the groups against the calendar exposed false matches. We kept each series tied to its original title and matched within a single feed so different organizations could run events with the same name.',
			aiCommit: '6ed6f5e6',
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
					label: 'Filters',
					title: 'Look for local advice',
					src: filters,
					alt: 'The Peers filter sheet shows six matches and controls for distance, member type, injury level and age.',
					text: 'The member opens the directory. The filter sheet lets them narrow the search by distance or choose which types of members to include.',
				},
				{
					label: 'Mentors',
					title: 'Find the person behind the post',
					src: mentors,
					alt: 'The Mentors tab shows five mentors, including Ari Demo in Oakland.',
					text: 'Switching from all peers to Mentors narrows the six profiles to five. Ari, who posted about the clinic, is in Oakland.',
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
			work: [
				{
					title: 'Shipping on iOS and Android',
					text: 'I set up signed Android builds and a Fastlane workflow that signs the iOS app and uploads it to TestFlight. I added push delivery through Apple Push Notification service and Firebase Cloud Messaging so alerts could reach the installed apps.',
					links: [
						['TestFlight', 'd4ba0ad0'],
						['Android builds', 'b063cee5'],
						['Apple push', 'a9d67dad'],
						['Firebase push', '5e8688ca'],
					],
				},
				{
					title: 'Making the directory easier to use',
					text: 'I built the first peer filter sheet and mentor flag. A teammate added distance and mentor filtering. I later regrouped the Include options. I also added a 160% text setting and stacked display controls at larger sizes so they fit on narrow phones.',
					links: [
						['Initial filters', 'd891af8e'],
						['Teammate’s filters', 'fde1c574'],
						['Include options', 'a64e8d40'],
						['Large text', '9f88539a'],
					],
				},
				{
					title: 'Reducing repeated event lookups',
					text: 'I batched RSVP lookups on Home. Separately, the event list called four SQL permission helpers inside another function. PostgreSQL kept planning them again for each private event. I switched the helpers to PL/pgSQL so their statements could reuse cached plans. On the test system, one member’s event list query fell from 364 ms to 47 ms. The access tests returned the same results.',
					links: [
						['Home feed', 'eab1c023'],
						['Query and access tests', '951239b9'],
					],
				},
			],
			release: 'Web by September 2026 · iOS November 5 · Android December 8, 2026',
			links: [
				{ label: 'App Store', href: 'https://apps.apple.com/us/app/the-sci-club/id6825594961' },
				{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.thesciclub.app' },
			],
		},
	},
	{
		name: "Mardini's Deli Cafe",
		metrics: [
			['32.5 → 10 s', 'lookup in simulated Stripe stall'],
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
			role: 'I built the ordering system for my family’s deli. The kitchen needs to know when to start cooking, even if a customer closes the browser right after paying.',
			ai: 'I used AI to help review payment security. One risk in the audit was that a repeated payment confirmation could change a refunded order back to paid. I limited that transition to unpaid orders. The regression test sends the same webhook again, checks that the placement time stays the same, then repeats it after a refund and checks that the refund still stands.',
			preview: [kitchen],
			groupOrdering: {
				src: group,
				alt: 'A group cart with three fictional diners, individual limits for guests and a $27 subtotal before checkout.',
				text: 'Each guest adds items through a shared link. Rails checks the deadline and prices each guest’s items against the current menu before accepting a change. The spending limit applies to guests. The organizer checks out once, and the kitchen receives one ticket with names on the items.',
			},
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
					text: 'The customer selects two falafel sandwiches and adds “Sauce on the side”. The app shows $16 before checkout.',
				},
				{
					label: 'Checkout',
					title: 'Review the pickup time',
					src: checkout,
					alt: 'The checkout page shows two sandwiches and the kitchen note. ASAP is selected, with an estimated 15-minute wait.',
					text: 'The customer reviews the order with ASAP selected. The estimated wait is 15 minutes. The next screen shows the kitchen’s view after online payment.',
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
			release: 'In use at my family’s deli · Live kitchen board',
			tracking:
				'After payment, the visible tracker checks every 5 seconds instead of 15. Polling keeps the order page on ordinary HTTP requests and avoids a persistent connection, at the cost of three times as many scheduled requests. The page pauses in the background, refreshes on return and stops after pickup or cancellation.',
		},
	},
	{
		name: 'Semi-Addicting Games',
		image: arcadeHome,
		metrics: [
			['16 games', 'in the arcade'],
			['28 power-ups', 'in Pixel Rally'],
		],
		link: arcade,
		linkLabel: 'All games',
		source: arcadeSource,
		description:
			'I expanded our team’s two-game school project into a React arcade. In Pixel Rally, two players can share a keyboard or play online and watch the same goal in slow motion.',
		tech: ['React', 'Canvas', 'PeerJS', 'Vitest'],
		study: {
			name: 'Pixel Rally',
			slug: 'pixel-rally',
			play: arcade + '/play/pixel-rally',
			release:
				'Cameron, John and I built the original two-game arcade for school in 2022. I rebuilt the arcade in 2026 and added Pixel Rally.',
			links: [{ label: '2022 team project', href: arcadeSource + '/tree/v1-classic' }],
			metrics: [
				['180 frames', 'in the 3-second replay buffer'],
				['28 power-ups', 'in Pixel Rally'],
			],
			ai: 'I asked an AI coding assistant to test multiplayer in two browser sessions, including what happens when messages arrive late. It reproduced the paddle jump, traced it to a stale position and wrote the fix and regression test. A second AI review checked the test by removing the fix in a scratch copy. The paddle jumped back to 250 instead of staying at 62.5, and the test failed.',
			role: 'A shot can split into several balls while the goal moves. If each browser rolls its own power-ups, the players could disagree about who scored. I built Pixel Rally around one simulation that both players watch.',
			preview: [rallyCourt],
			title: 'From serve to slow motion',
			screenNote: 'Classic mode against the CPU · Captured from a local build',
			screens: [
				{
					label: 'Setup',
					wide: true,
					src: rallySetup,
					alt: 'Classic Mode set to five points against the Normal CPU, with all 28 power-ups enabled.',
					title: 'Try a specific combination',
					text: 'Choose Disable All, then enable Giant Ball and Decoy. Pick up Giant Ball before Decoy and both balls will be oversized. Add Moving Goal to see how the changing target affects a return.',
				},
				{
					label: 'Court',
					wide: true,
					src: rallyCourt,
					alt: 'Cyan and pink paddles guard narrow goals on a neon court with six power-up icons.',
					title: 'Aim for the opening',
					text: 'Only the gap between the posts counts as a goal. A shot above or below it bounces back. Time a boost as the ball meets your paddle to speed up the return.',
				},
				{
					label: 'Replay',
					wide: true,
					src: rallyReplay,
					alt: 'The replay zooms in on the ball and court with a yellow Skip button below.',
					title: 'Watch the point again',
					text: 'After the goal, the replay shows the approach at half speed. The ball trail, paddle positions and remaining power-ups come from the recorded match.',
				},
			],
		},
	},
];

export default projectData;
