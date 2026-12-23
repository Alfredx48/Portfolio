# Alfred Shaheen · Software Engineer

[Portfolio](https://alfredshaheen.dev/) · [Résumé](src/assets/Resume.pdf) · [Contact](https://alfredshaheen.dev/contact) · [GitHub](https://github.com/Alfredx48)

I build web and mobile software for a spinal cord injury community, my family’s deli and a browser arcade. I’m looking for my first frontend, backend or full-stack engineering role.

## Engineering case studies

| Project | Problem and evidence |
| --- | --- |
| [The SCI Club](https://alfredshaheen.dev/projects/the-sci-club) | **Who can read a private message?** I moved repeated membership checks out of the per-row path in PostgreSQL. A local query for 1,000 messages went from 54 ms to 0.4 ms. [Access tests](https://github.com/Alfredx48/TheSciClub/commit/9e2be9af) compared visibility for 19 test users. |
| [Mardini’s Deli Cafe](https://alfredshaheen.dev/projects/mardinis) | **What if Stripe stops responding or confirms payment twice?** A simulated stall exposed overlapping retries. Tuning the Rails client reduced the lookup from 32.5 to 10 seconds. The study also shows how a row lock protects orders from duplicate confirmations. |
| [Pixel Rally](https://alfredshaheen.dev/projects/pixel-rally) | **Why did a paddle jump when the player released a key?** With 180 ms of artificial delay, a stale target sent the paddle back to center. The [fix and regression test](https://github.com/Alfredx48/semi-addicting-games/commit/9522042a322b20ccaba3059071d871c03388d597) distinguish a key release from a pointer move. [Play the game](https://semi-addicting-games.netlify.app/play/pixel-rally). |

I used AI coding tools on these projects. Each study describes a specific example and how the work was checked. The SCI Club and Mardini’s walkthroughs use fictional data. Pixel Rally shows a local match against the CPU.

## Inside this portfolio

- **Rendering and sharing.** [SolidJS and Vite](src/index.jsx) power the interactive site. The [build script](scripts/prerender.js) renders all three studies to HTML, generates the sitemap and creates a 404 page. [Route metadata](src/data/pages.js) keeps canonical links and share cards in sync across direct visits and client navigation.
- **Accessibility.** The [app shell](src/App.jsx) offers a skip link and keyboard shortcuts. [Modal focus management](src/utils/modalFocus.js) keeps keyboard navigation inside open dialogs. The [walkthrough](src/components/home/ProductTour.jsx) announces screen changes and offers full-size images.
- **Tests.** [GitHub Actions](.github/workflows/check.yml) runs lint, a production build and Vitest on pushes and pull requests. Examples include [case study navigation](src/components/home/Projects.test.jsx), [share metadata](src/data/pages.test.js) and [Tic-Tac-Toe search](src/components/tictactoe/logic.test.js).

## Run locally

Use Node.js 22.12 or newer and npm. Run each command from the repository root.

```bash
npm ci
npm run check     # lint, production build and all tests
npm run dev       # development server on http://localhost:3000
npm test          # Vitest watch mode
npm run build     # production files in dist/
npm run preview   # serve the production build locally
```

The [project data](src/data/projectData.js) holds the project cards and walkthroughs. [Engineering.jsx](src/components/home/Engineering.jsx) contains the technical explanations. Netlify serves the static build and returns the generated 404 page for unknown paths.

## Playground and shortcuts

Open [Games & stats](https://alfredshaheen.dev/games) for the full collection. The [Ultimate Tic-Tac-Toe opponent](src/components/tictactoe/ultimate/logic.js) and [collision simulator](src/components/rpc-simulator/simulation.js) are examples of game logic separate from the UI.

- Press **Ctrl+K** or **⌘K** to open the command palette.
- On desktop, move the cursor across the gap in the homepage header to reveal three hidden games. The Playground also links to them.
- On game pages, use the trophy button to view achievements saved in the browser.
- Try **↑ ↑ ↓ ↓ ← → ← → B A**.
