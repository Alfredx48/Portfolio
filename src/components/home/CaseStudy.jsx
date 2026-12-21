import { A } from '@solidjs/router';
import { For, onMount, Show } from 'solid-js';
import './study.css';
import ProductTour from './ProductTour';
import Walkthrough from './Walkthrough';

export default function CaseStudy(props) {
	onMount(() => {
		document.title = props.project.name + ' | Alfred Shaheen';
	});
	return (
		<article class="study" classList={{ restaurant: props.study.slug === 'mardinis' }}>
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
			<p class="screen-note">Screenshots from a local build · Fictional data</p>
			<ProductTour screens={props.study.screens} />
			<h2>{props.study.designTitle}</h2>
			<p>{props.study.design}</p>
			<p class="solution">{props.study.result}</p>
			<details class="experiment">
				<summary>{props.study.simulation} · Simulation</summary>
				<Walkthrough study={props.study} />
			</details>
			<Show when={props.study.tracking}>
				<h2>Keeping pickup times current</h2>
				<p>{props.study.tracking}</p>
			</Show>
			<Show when={props.study.groupOrdering}>
				<h2>One ticket for the whole group</h2>
				<p>{props.study.groupOrdering}</p>
			</Show>
			<Show when={props.study.benchmark}>
				<h2>Faster event lookups</h2>
				<p>{props.study.benchmark}</p>
			</Show>
			<Show when={props.study.work}>
				<h2>More of my work</h2>
				<ul class="study-work">
					<For each={props.study.work}>
						{([area, summary, commit]) => (
							<li>
								<a href={props.project.source + '/commit/' + commit} target="_blank" rel="noopener noreferrer">
									{area} ↗
								</a>
								<p>{summary}</p>
							</li>
						)}
					</For>
				</ul>
			</Show>
			<footer>
				<A href="/#projects">← All projects</A>
				<A href="/contact">Get in touch →</A>
			</footer>
		</article>
	);
}
