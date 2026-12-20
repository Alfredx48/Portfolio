import { createSignal, For } from 'solid-js';

// Local illustrations only. No application sessions, APIs or production records.
export default function CaseStudy(props) {
	const [step, setStep] = createSignal(0);
	const current = () => props.study.steps[step()];
	return (
		<details class="study">
			<summary>Engineering case study</summary>
			<h4>{props.study.title}</h4>
			<p>{props.study.challenge}</p>
			<figure class="study-screen">
				<div class="study-images">
					<For each={props.study.screens}>
						{(screen) => (
							<a href={screen.src} target="_blank" rel="noopener noreferrer">
								<img loading="lazy" src={screen.src} alt={screen.alt} />
							</a>
						)}
					</For>
				</div>
				<figcaption>{props.study.caption}</figcaption>
			</figure>
			<figure>
				<figcaption>Interactive example · Fictional data</figcaption>
				<div class="study-controls">
					<For each={props.study.steps}>
						{(item, i) => (
							<button aria-pressed={step() === i()} onClick={() => setStep(i())}>
								{item.label}
							</button>
						)}
					</For>
				</div>
				<div aria-live="polite">
					<strong>{current().heading}</strong>
					<p>{current().text}</p>
				</div>
			</figure>
			<h4>How it works</h4>
			<p>{props.study.design}</p>
			<h4>What I changed</h4>
			<p>{props.study.result}</p>
			<p class="study-release">{props.study.release}</p>
			<div class="card-links">
				<For each={props.study.links}>
					{(link) => (
						<a href={link.href} target="_blank" rel="noopener noreferrer">
							{link.label}
						</a>
					)}
				</For>
			</div>
		</details>
	);
}
