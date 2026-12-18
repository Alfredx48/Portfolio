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
			'A private, invite-only community for people living with spinal cord injury, on the web and as iPhone and Android apps in the App Store and Google Play. Members find peers and mentors, chat in topic rooms and direct messages, and RSVP to events imported nightly from partner organizations. Row-level security keeps conversations private, and the app is built accessibility-first: adjustable text size, large tap targets and full screen-reader support.',
		tech: [
			'React 19',
			'TypeScript',
			'Vite',
			'React Router',
			'Tailwind CSS',
			'Supabase',
			'PostgreSQL',
			'Edge Functions',
			'Capacitor',
			'Web Push',
			'Vitest',
			'Playwright',
			'Netlify',
		],
	},
	{
		name: "Mardini's Deli Cafe",
		image: mardinis,
		link: 'https://mardinismenlopark.com',
		linkLabel: 'Live site',
		description:
			"The live website and online ordering system for my family's deli in Menlo Park. Customers order ahead for pickup, pay with Stripe or at the counter, and follow their order live. Staff run the restaurant from an admin dashboard: a kitchen board with new-order chimes, refunds, menu editing with a one-tap sold-out switch, hours, catering requests, and an Android kitchen app. The server re-prices every order so a card order never reaches the kitchen unpaid.",
		tech: ['React', 'Ruby on Rails', 'PostgreSQL', 'Supabase', 'Stripe', 'React Router', 'Capacitor', 'RSpec', 'Render'],
	},
	{
		name: 'Semi-Addicting Games',
		image: semiGames,
		link: 'https://semi-addicting-games.netlify.app',
		linkLabel: 'Live site',
		source: 'https://github.com/Alfredx48/semi-addicting-games',
		description:
			'A free arcade of 15 browser games, rebuilt in 2026 from a 2022 school project as a tribute to the flash game sites of the 2000s. It has classics, arcade, action, puzzle and strategy games, from Night Swarm and Tower Defense to Brick Drop and Minefield, plus Tic-Tac-Toe you can play with a friend online. The games work with touch on phones, and best scores and streaks are saved in the browser, so there is no sign-up and no back end.',
		tech: ['React 19', 'Vite', 'React Router', 'PeerJS', 'Canvas', 'Vitest', 'Testing Library', 'Netlify'],
	},
];

export default projectData;
