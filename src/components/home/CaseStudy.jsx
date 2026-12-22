import { A } from '@solidjs/router';
import { For, onMount, Show } from 'solid-js';
import './study.css';
import ProductTour from './ProductTour';
import Engineering from './Engineering';
import { ProjectFacts } from './Projects';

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
				<ProjectFacts project={props.project} />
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
				<a class="tour-jump" href="#product-tour">
					Jump to app screenshots ↓
				</a>
			</header>
			<Engineering project={props.project} />
			<h2 id="product-tour" tabIndex="-1">
				{props.study.title}
			</h2>
			<p class="screen-note">Screenshots from a local build · Fictional data and simulated API responses</p>
			<ProductTour screens={props.study.screens} />
			<h2>How I used AI</h2>
			<p>{props.study.ai}</p>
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
