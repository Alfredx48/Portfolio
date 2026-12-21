import { createEffect, createSignal, For, Match, Show, Switch } from 'solid-js';
import './walkthrough.css';

const mentors = [
	{
		name: 'Ari',
		interest: 'Adaptive sports',
		question: 'What was your first practice like?',
		reply: 'I watched a drill, then joined a doubles game.',
	},
	{
		name: 'Sam',
		interest: 'Accessible travel',
		question: 'Where did you go on your first trip?',
		reply: 'I took the train to the coast with a friend.',
	},
];

function Club(props) {
	const [mentor, select] = createSignal(mentors[0]);
	const [participant, setParticipant] = createSignal(false);
	createEffect(() => {
		if (props.step < 2) setParticipant(false);
	});
	return (
		<div class="scene">
			<div class="scene-bar">
				The SCI Club <span>{props.step === 0 ? 'Peers' : 'Messages'}</span>
			</div>
			<div class="scene-body">
				<Show
					when={props.step === 0}
					fallback={
						<>
							<Show when={props.step === 2}>
								<div class="scene-options" role="group" aria-label="View conversation as">
									<button aria-pressed={!participant()} onClick={() => setParticipant(false)}>
										Other member
									</button>
									<button aria-pressed={participant()} onClick={() => setParticipant(true)}>
										Participant
									</button>
								</div>
							</Show>
							<div aria-live="polite">
								<Show
									when={props.step === 1 || participant()}
									fallback={
										<div class="blocked">
											<svg
												width="32"
												height="32"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												stroke-width="1.7"
												aria-hidden="true"
											>
												<rect x="4" y="10" width="16" height="12" rx="3" />
												<path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3" />
											</svg>
											<strong>Another member · No access</strong>
											<span>0 messages returned</span>
										</div>
									}
								>
									<strong>You and {mentor().name}</strong>
									<div class="bubble outgoing">{mentor().question}</div>
									<div class="bubble">{mentor().reply}</div>
								</Show>
							</div>
						</>
					}
				>
					<strong>Mentors · 2 matches</strong>
					<For each={mentors}>
						{(person) => (
							<button class="mentor" aria-pressed={person === mentor()} onClick={() => select(person)}>
								<span class="initial">{person.name[0]}</span>
								<span>
									<strong>{person.name}</strong>
									{person.interest}
								</span>
							</button>
						)}
					</For>
				</Show>
			</div>
		</div>
	);
}

function Deli(props) {
	const [quantity, setQuantity] = createSignal(2);
	const [minutes, setMinutes] = createSignal(15);
	createEffect(() => {
		if (props.step < 2) {
			setMinutes(15);
		}
	});
	return (
		<div class="scene">
			<div class="scene-bar">
				Mardini’s <span>{['Pickup order', 'Checkout', 'Kitchen board', 'Order tracking'][props.step]}</span>
			</div>
			<div class="scene-body">
				<strong>Demo order #042</strong>
				<div class="order-line">
					<span>{quantity()} × Deli sandwich</span>
					<strong aria-live="polite">${quantity() * 8}</strong>
				</div>
				<Switch>
					<Match when={props.step === 0}>
						<div class="order-line">
							<span>$8 each</span>
							<div class="counter">
								<button aria-label="Remove sandwich" disabled={quantity() === 1} onClick={() => setQuantity(quantity() - 1)}>
									−
								</button>
								{quantity()}
								<button aria-label="Add sandwich" disabled={quantity() === 9} onClick={() => setQuantity(quantity() + 1)}>
									+
								</button>
							</div>
						</div>
					</Match>
					<Match when={props.step === 1}>
						<div class="scene-options" role="group" aria-label="Payment method">
							<button aria-pressed={!props.counter} onClick={() => props.choose(false)}>
								Online
							</button>
							<button aria-pressed={props.counter} onClick={() => props.choose(true)}>
								At pickup
							</button>
						</div>
						<strong aria-live="polite">{props.counter ? 'Pay at counter' : 'Card payment pending'}</strong>
					</Match>
					<Match when={props.step === 2}>
						<strong>
							{props.counter ? 'Pay at pickup' : 'Paid'} · {props.ready ? 'Ready for pickup' : 'Ready to prepare'}
						</strong>
						<Show when={!props.ready}>
							<div class="order-line">
								<span aria-live="polite">{minutes()} min</span>
								<button disabled={minutes() >= 60} onClick={() => setMinutes(minutes() + 5)}>
									+5 min
								</button>
							</div>
						</Show>
					</Match>
					<Match when={props.step === 3}>
						<div class="pickup" aria-live="polite">
							{props.ready ? 'Ready for pickup' : 'Pickup in ' + minutes() + ' min'}
						</div>
						<Show
							when={!props.ready}
							fallback={
								<strong>
									{props.counter ? 'Pay $' + quantity() * 8 + ' at the counter.' : 'Paid online · Show #042 at the counter.'}
								</strong>
							}
						>
							<button onClick={() => props.markReady()}>Mark ready as staff</button>
						</Show>
					</Match>
				</Switch>
			</div>
		</div>
	);
}

export default function Walkthrough(props) {
	const deli = props.study.slug === 'mardinis';
	const [step, setStep] = createSignal(0);
	const [ready, setReady] = createSignal(false);
	createEffect(() => {
		if (step() < 2) setReady(false);
	});
	const [counter, choose] = createSignal(false);
	const [run, reset] = createSignal(1);
	const current = () => props.study.steps[step()];
	const last = () => step() === props.study.steps.length - 1;
	function advance() {
		if (!last()) return setStep(step() + 1);
		choose(false);
		reset(run() + 1);
		setStep(0);
	}
	return (
		<figure class="tour" classList={{ deli }}>
			<figcaption>Interactive simulation · Fictional data</figcaption>
			<ol class="flow" aria-label="Walkthrough steps">
				<For each={props.study.steps}>
					{(item, i) => (
						<li>
							<button aria-pressed={step() === i()} onClick={() => setStep(i())}>
								<span aria-hidden="true">{i() + 1}</span>
								{item.label}
							</button>
						</li>
					)}
				</For>
			</ol>
			<div class="tour-layout">
				<div class="stage">
					{/* A keyed render gives each replay fresh mentor and cart selections. */}
					<Show keyed when={run()}>
						{(_run) =>
							deli ? (
								<Deli ready={ready()} markReady={() => setReady(true)} step={step()} counter={counter()} choose={choose} />
							) : (
								<Club step={step()} />
							)
						}
					</Show>
				</div>
				<div class="tour-guide">
					<div aria-live="polite" aria-atomic="true">
						<h3>{ready() ? 'Order ready for pickup' : current().title}</h3>
						<p>
							{ready()
								? counter()
									? 'The kitchen finished the order. The customer still needs to pay at the counter.'
									: 'The kitchen finished the order. The customer can collect it without paying again.'
								: (current().text ??
									(counter()
										? 'The ticket goes straight to the kitchen. Staff collect payment when the customer arrives.'
										: 'The order stays off the kitchen board until Rails verifies the full payment with Stripe.'))}
						</p>
					</div>
					<div class="tour-actions">
						<button disabled={!step()} onClick={() => setStep(step() - 1)}>
							Back
						</button>
						<button onClick={advance}>
							{last() ? 'Start over' : deli && step() === 1 && counter() ? 'Send to kitchen' : current().action}{' '}
							<span aria-hidden="true">{last() ? '↺' : '→'}</span>
						</button>
					</div>
				</div>
			</div>
		</figure>
	);
}
