import { A } from '@solidjs/router';
import { For, onMount, Show } from 'solid-js';
import './study.css';
import ProductTour from './ProductTour';
import Engineering from './Engineering';
import { PlayLink, ProjectFacts } from './Projects';

export default function CaseStudy(props) {
	const name = () => props.study.name ?? props.project.name;
	onMount(() => {
		document.title = name() + ' | Alfred Shaheen';
	});
	return (
		<article
			class="study"
			classList={{ restaurant: props.study.slug === 'mardinis', rally: props.study.slug === 'pixel-rally' }}
		>
			<A href="/#projects" class="back-link">
				← All projects
			</A>
			<header>
				<p class="eyebrow">Engineering case study</p>
				<h1>{name()}</h1>
				<p>{props.study.release}</p>
				<div class="study-intro">
					<p class="contribution">{props.study.role}</p>
					<Show when={props.study.play}>
						<img
							src={props.study.preview[0]}
							alt="Pixel Rally in play with power-ups scattered between the two goals."
							width="1100"
							height="675"
						/>
					</Show>
				</div>
				<ProjectFacts project={props.project} metrics={props.study.metrics} />
				<div class="card-links">
					<PlayLink study={props.study} />
					<a href={props.project.link} target="_blank" rel="noopener noreferrer">
						{props.project.linkLabel}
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
				<a class="tour-jump" href="#product-tour">
					Jump to {props.study.play ? 'game' : 'app'} screenshots ↓
				</a>
			</header>
			<Engineering project={props.project} />
			<h2 id="product-tour" tabIndex="-1">
				{props.study.title}
			</h2>
			<p class="screen-note">
				{props.study.screenNote ?? 'Screenshots from a local build · Fictional data and simulated API responses'}
			</p>
			<ProductTour screens={props.study.screens} />
			<Show when={props.study.ai}>
				<h2>How I used AI</h2>
				<p>{props.study.ai}</p>
			</Show>
			<Show when={props.study.aiCommit}>
				<a href={props.project.source + '/commit/' + props.study.aiCommit} target="_blank" rel="noopener noreferrer">
					See the matching rules and examples ↗
				</a>
			</Show>
			<footer>
				<A href="/#projects">← All projects</A>
				<A href="/contact">Get in touch →</A>
			</footer>
		</article>
	);
}
