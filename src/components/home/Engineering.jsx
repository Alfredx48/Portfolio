import { For, Show } from 'solid-js';

function EvidenceLinks(props) {
	return (
		<div class="card-links">
			<For each={props.links}>
				{([label, hash]) => (
					<a href={props.source + '/commit/' + hash} target="_blank" rel="noopener noreferrer">
						{label}
					</a>
				)}
			</For>
		</div>
	);
}

function ChatPolicy(props) {
	return (
		<>
			<h2>Faster chat reads with the same access rules</h2>
			<p>
				Members can discover each other in the directory. Only participants can read a private conversation. PostgreSQL
				row-level security (RLS) enforces that boundary even when someone requests a thread directly by ID.
			</p>
			<p>
				Loading a long thread repeated the same membership check for every message. I changed eight read policies to fetch
				the reader’s permitted thread or room IDs once per policy per query. A ninth policy checks membership and
				administrator status once per query when listing rooms.
			</p>
			<figure class="policy">
				<figcaption>Message policy · membership condition only</figcaption>
				<strong>Before · per row</strong>
				<code>public.is_thread_member(thread_id)</code>
				<strong>After · reuse the list</strong>
				<code>thread_id = any ((select public.my_thread_ids())::uuid[])</code>
			</figure>
			<p>
				The old function took each message’s thread ID as input. The new subquery depends only on the reader. PostgreSQL can
				run it once as an InitPlan and reuse the result. Each row still needs a comparison against the list, so the number of
				threads a reader belongs to matters.
			</p>
			<p>
				The blocked-author check stayed in place. Across 19 test users and 31 tables and functions, each user saw the same
				rows before and after. A deliberately overpermissive version that returned every thread failed that comparison.
			</p>
			<p>
				Locally, reading a 1,000-message thread took <strong>0.4 ms instead of 54 ms</strong>. The conversation list went
				from 97 ms to 2 ms. One smaller query for reactions went from 1.6 ms to 1.8 ms. The policy changes shipped after
				these local measurements.
			</p>
			<EvidenceLinks
				source={props.source}
				links={[
					['Read policies and local test results', '9e2be9af'],
					['Private conversations', '97693d9c'],
				]}
			/>
		</>
	);
}

function Payments(props) {
	return (
		<>
			<h2>When Stripe tied up all three threads in a load test</h2>
			<p>
				During a load test, Stripe lookups stalled for about 71 seconds. All three web server threads were waiting. The
				health check failed, the server restarted and the site returned 502 errors for roughly three minutes.
			</p>
			<p>
				I tested against a server that accepted connections but never replied. My first configuration still waited 32.5
				seconds. Ruby’s Net::HTTP was retrying GET requests in addition to Stripe’s own retries. I disabled the Stripe
				library retries and shortened the timeouts.
			</p>
			<figure class="policy">
				<figcaption>Rails initializer · Stripe client settings, in seconds</figcaption>
				<pre>
					<code>{`Stripe.open_timeout = 3
Stripe.read_timeout = 5
Stripe.write_timeout = 5
Stripe.max_network_retries = 0`}</code>
				</pre>
			</figure>
			<p>
				In that controlled test, <strong>lookups stopped after 10.0 seconds and creates after 5.0 seconds</strong>. The GET
				retried once. The POST did not. Those are observed times for a silent server, not limits on every request.
			</p>
			<p>
				A separate 30-minute load test finished with zero 5xx errors and zero restarts. The original stall didn’t recur, so
				that run alone couldn’t confirm the timeout fix. Three simultaneous stalls can still occupy all three threads long
				enough to miss the five-second health check.
			</p>
			<h2>How one payment becomes one ticket</h2>
			<p>
				The browser and a signed Stripe webhook can both confirm payment. Rails verifies the webhook signature, then checks
				the current payment status, order reference, currency and amount with Stripe. Both paths lock the same order row
				before marking it paid. If the other request already did that, the second one exits without placing the order again.
			</p>
			<figure class="policy">
				<figcaption>Rails order model · payment confirmation under a row lock</figcaption>
				<pre>
					<code>{`def mark_paid!(payment_intent_id)
  with_lock do
    return self unless payment_status == "unpaid"

    update!(payment_status: "paid", payment_intent_id: payment_intent_id)
    mark_placed! unless placed?
  end
  self
end`}</code>
				</pre>
			</figure>
			<figure class="study-breakdown">
				<figcaption>Rails checks the menu price before routing the order</figcaption>
				<dl>
					<dt>Pay at pickup</dt>
					<dd>Send the ticket to the kitchen. Staff collect payment at pickup.</dd>
					<dt>Card pending</dt>
					<dd>
						Keep the ticket off the board. The visible page polls every 4 seconds. Rails uses a 10-second cache entry per
						order to limit those polls’ Stripe lookups.
					</dd>
					<dt>Stripe times out</dt>
					<dd>Return HTTP 503 from the webhook so Stripe retries, even if the customer closed the page.</dd>
					<dt>Card confirmed</dt>
					<dd>Release the ticket only after the server verifies the full amount with Stripe.</dd>
				</dl>
			</figure>
			<p>
				The Rails request tests simulate a Stripe timeout. They check that customers can still open the order page, the order
				stays unpaid after a failed confirmation, and the webhook returns 503 for a retry.
			</p>
			<figure class="policy">
				<figcaption>RSpec · assertions after a webhook lookup times out</figcaption>
				<pre>
					<code>{`expect(response).to have_http_status(:service_unavailable)
expect(order.reload.payment_status).to eq("unpaid")`}</code>
				</pre>
			</figure>
			<h2>Keeping pickup times current</h2>
			<p>{props.study.tracking}</p>
			<h2>One ticket for the whole group</h2>
			<div class="product-view group-order">
				<a class="screen-link" href={props.study.groupOrdering.src} target="_blank" rel="noopener noreferrer">
					<img
						src={props.study.groupOrdering.src}
						loading="lazy"
						alt={props.study.groupOrdering.alt}
						width="624"
						height="1280"
					/>
					<span>Open full size ↗</span>
				</a>
				<div class="screen-story">
					<p class="screen-note">Separate group order · Fictional data</p>
					<p>{props.study.groupOrdering.text}</p>
				</div>
			</div>
		</>
	);
}

function PixelRally(props) {
	const revision = props.source + '/blob/651fe59004622830c843c0d45f32eff4d577a27f/';
	const code = revision + 'src/games/pixel-rally/';
	return (
		<>
			<h2>Which browser decides the score?</h2>
			<p>
				The guest sends paddle movement and boost commands over PeerJS. The host runs the physics, checks collisions and
				awards points. It sends the current court to the guest up to 30 times a second during play. If the connection backs
				up, the host skips intermediate frames.
			</p>
			<p>
				That keeps both players on the same score, but the guest has to wait for a round trip to see a return. It also means
				players have to trust the host. The guest can request a boost, but sending a new score has no effect.
			</p>
			<div class="card-links">
				<a href={code + 'online.js'} target="_blank" rel="noopener noreferrer">
					Match updates
				</a>
				<a href={code + 'online.test.js#L67-L82'} target="_blank" rel="noopener noreferrer">
					Guest input test
				</a>
			</div>
			<h2>Why the paddle snapped back to center</h2>
			<p>
				The test used two browser profiles on one computer with <strong>180 ms of artificial delay</strong> on messages from
				the guest. Holding the up arrow moved the paddle from 250 to 55 court units on the host. Releasing it sent the paddle
				straight back to 250.
			</p>
			<p>
				The guest was still sending its old target alongside the stop command. The host treated that position as a new
				destination. The fix gives a key release its own flag so the host stops the paddle where it is. Mouse and touch
				inputs still send a destination.
			</p>
			<p>
				The regression test advances the host while the guest still has the old position, releases the key, then runs 18 more
				physics steps. The paddle must stay put until a new pointer target arrives.
			</p>
			<div class="card-links">
				<a
					href={revision + 'docs/pixel-rally/showcase/README.md#two-independent-sessions'}
					target="_blank"
					rel="noopener noreferrer"
				>
					Two-browser test
				</a>
				<a
					href={props.source + '/commit/9522042a322b20ccaba3059071d871c03388d597'}
					target="_blank"
					rel="noopener noreferrer"
				>
					See the fix
				</a>
				<a href={code + 'online.test.js#L128-L143'} target="_blank" rel="noopener noreferrer">
					Key release regression test
				</a>
			</div>
			<h2>Replay the point without rolling the dice again</h2>
			<p>
				The simulation advances in steps of 1/120 second. With replays enabled, the host saves every other step, including
				ball trails, paddles and pickups. A circular buffer holds 180 frames, or three seconds of play. Once it fills, each
				new frame replaces the oldest one. Even a minute-long rally needs just those 180 slots.
			</p>
			<p>
				At half speed, the host reads those frames back and sends the displayed frame to the guest. Neither browser needs to
				simulate the collision a second time.
			</p>
			<div class="card-links">
				<a href={code + 'history.js'} target="_blank" rel="noopener noreferrer">
					Replay buffer
				</a>
				<a href={code + 'PixelRally.jsx#L441-L450'} target="_blank" rel="noopener noreferrer">
					Game loop
				</a>
			</div>
			<h2>What happens when nine effects overlap?</h2>
			<p>
				Flashbang should wear off while Cloud Cover is still active. A single timer for the whole court would clear both.
				Each effect belongs to the player, ball or court it changes, so the two players can even have separate clouds.
			</p>
			<figure class="study-breakdown">
				<figcaption>One regression test, three views of the same rally</figcaption>
				<dl>
					<dt>Host</dt>
					<dd>After 181 physics steps, the flash has expired and both players still have cloud cover.</dd>
					<dt>Guest</dt>
					<dd>A second match loads a copy of the host’s frame. Its active effect indicators must match the host’s.</dd>
					<dt>Replay</dt>
					<dd>The earlier frame still has 1.5 seconds of flash remaining. The live countdown left that snapshot intact.</dd>
				</dl>
			</figure>
			<div class="card-links">
				<a href={code + 'powerRules.test.js#L256-L279'} target="_blank" rel="noopener noreferrer">
					Read the test
				</a>
				<a href={code + 'compatibility.js'} target="_blank" rel="noopener noreferrer">
					Power-up rules
				</a>
			</div>
		</>
	);
}

export default function Engineering(props) {
	return (
		<section class="engineering" aria-label="Engineering decisions">
			<Show when={props.project.study.slug === 'the-sci-club'}>
				<ChatPolicy source={props.project.source} />
				<For each={props.project.study.work}>
					{(area) => (
						<section>
							<h2>{area.title}</h2>
							<p>{area.text}</p>
							<EvidenceLinks source={props.project.source} links={area.links} />
						</section>
					)}
				</For>
			</Show>
			<Show when={props.project.study.slug === 'mardinis'}>
				<Payments study={props.project.study} />
			</Show>
			<Show when={props.project.study.slug === 'pixel-rally'}>
				<PixelRally source={props.project.source} />
			</Show>
		</section>
	);
}
