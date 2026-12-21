import { A } from '@solidjs/router';
import { For, onMount, Show } from 'solid-js';
import './study.css';
import Walkthrough from './Walkthrough';

export default function CaseStudy(props) {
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
			<Walkthrough study={props.study} />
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
