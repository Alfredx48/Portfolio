import { For, Show } from 'solid-js';

function EvidenceLinks(props) {
	return (
		<div class="card-links">
			<For each={props.links}>
				{([label, hash]) => (
					<a href={props.source + '/commit/' + hash} target="_blank" rel="noopener noreferrer">
						{label} ↗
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
				Loading a long thread repeated the same membership check for every message. I changed nine read policies to fetch the
				reader’s permitted thread or room IDs once per policy per query.
			</p>
			<figure class="policy">
				<figcaption>Message policy · membership condition only</figcaption>
				<strong>Before · per row</strong>
				<code>public.is_thread_member(thread_id)</code>
				<strong>After · reuse the list</strong>
				<code>thread_id = any ((select public.my_thread_ids())::uuid[])</code>
			</figure>
			<p>
				The blocked-author check stayed in place. Across 19 test users and 31 tables and functions, each user saw the same
				rows before and after. A deliberately overpermissive version that returned every thread failed that comparison.
			</p>
			<p>
				Locally, reading a 1,000-message thread took <strong>0.4 ms instead of 54 ms</strong>. The conversation list went
				from 97 ms to 2 ms. One smaller query for reactions went from 1.6 ms to 1.8 ms.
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
				I set a 3-second connection timeout and 5-second read and write timeouts. I also disabled automatic retries in the
				Stripe library. A slow response can now leave an order pending, so the app needs a safe way to check again.
			</p>
			<figure class="payment-paths">
				<figcaption>Rails checks the menu price before routing the order</figcaption>
				<dl>
					<dt>Pay at pickup</dt>
					<dd>Send the ticket to the kitchen. Staff collect payment at pickup.</dd>
					<dt>Card pending</dt>
					<dd>Keep the ticket off the board. The tracking page checks again on the next poll.</dd>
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

export default function Engineering(props) {
	return (
		<section class="engineering" aria-label="Engineering decisions">
			<Show when={props.project.study.slug === 'the-sci-club'} fallback={<Payments study={props.project.study} />}>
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
		</section>
	);
}
