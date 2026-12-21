import { A } from '@solidjs/router';
import { createSignal, For, onMount, Show } from 'solid-js';
import './study.css';

export default function CaseStudy(props) {
	const [step, setStep] = createSignal(0);
	const current = () => props.study.steps[step()];
	onMount(() => {
		document.title = props.project.name + ' | Alfred Shaheen';
	});
	return (
		<article class="study">
			<A href="/#projects" class="back-link">
				← All projects
			</A>
			<header>
				<p class="eyebrow">Engineering case study</p>
				<h1>{props.project.name}</h1>
				<p>{props.study.release}</p>
				<p class="contribution">{props.study.role}</p>
				<div class="card-links">
					<a href={props.project.link} target="_blank" rel="noopener noreferrer">
						Live site
					</a>
					<Show when={props.project.source}>
						<a href={props.project.source} target="_blank" rel="noopener noreferrer">
							Source
						</a>
					</Show>
					<Show when={props.project.privateSource}>
						<span>Private repository</span>
					</Show>
					<For each={props.study.links}>
						{(link) => (
							<a href={link.href} target="_blank" rel="noopener noreferrer">
								{link.label}
							</a>
						)}
					</For>
				</div>
			</header>
			<h2>{props.study.title}</h2>
			<p>{props.study.challenge}</p>
			<figure class="example">
				<figcaption>Interactive walkthrough · Fictional data</figcaption>
				<ol class="flow" aria-label="System architecture">
					<For each={props.study.flow}>
						{([system, action], i) => (
							<li>
								<button
									aria-pressed={step() === i()}
									aria-label={props.study.steps[i()].label}
									aria-description={system + ' · ' + action}
									onClick={() => setStep(i())}
								>
									<span>
										0{i() + 1} · {props.study.steps[i()].label}
									</span>
									<strong>{system}</strong>
									{action}
								</button>
							</li>
						)}
					</For>
				</ol>
				<div aria-live="polite" aria-atomic="true">
					<strong>{current().heading}</strong>
					<p>{current().text}</p>
				</div>
			</figure>
			<h2>How it works</h2>
			<p>{props.study.design}</p>
			<h2>What I changed</h2>
			<p>{props.study.result}</p>
			<Show when={props.study.benchmark}>
				<h2>Event query performance</h2>
				<p>{props.study.benchmark}</p>
			</Show>
			<h2>{props.study.screenTitle}</h2>
			<p>{props.study.screenNote}</p>
			<figure>
				<div class="study-images">
					<For each={props.study.screens}>
						{(screen) => (
							<a href={screen.src} target="_blank" rel="noopener noreferrer">
								<img loading="lazy" src={screen.src} alt={screen.alt} />
								Open full size ↗
							</a>
						)}
					</For>
				</div>
				<figcaption>{props.study.caption}</figcaption>
			</figure>
			<footer>
				<A href="/#projects">← All projects</A>
				<A href="/contact">Get in touch →</A>
			</footer>
		</article>
	);
}
