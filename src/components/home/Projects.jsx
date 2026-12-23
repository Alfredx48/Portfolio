import { For, Show } from 'solid-js';
import { A } from '@solidjs/router';
import projectData from '../../data/projectData';

export function PlayLink(props) {
	return (
		<Show when={props.study?.play}>
			<a class="play-link" href={props.study.play} target="_blank" rel="noopener noreferrer">
				Play {props.study.name}
			</a>
		</Show>
	);
}

function ProjectCard(props) {
	return (
		<article class="card project-card">
			<div class="project-art" aria-hidden="true">
				<For each={props.project.image ? [props.project.image] : props.project.study.preview}>{(src) => <img src={src} alt="" />}</For>
			</div>
			<div class="project-body">
				<h3 class="card-title">
					<a href={props.project.link} target="_blank" rel="noopener noreferrer">
						{props.project.name}
						<span class="arrow" aria-hidden="true">
							↗
						</span>
					</a>
				</h3>
				<p>{props.project.description}</p>
				<ProjectFacts project={props.project} />
				<div class="card-links">
					<PlayLink study={props.project.study} />
					<Show when={props.project.study}>
						{(study) => (
							<A
								class="study-link"
								aria-label={'Engineering case study for ' + (study().name ?? props.project.name)}
								href={'/projects/' + study().slug}
							>
								Engineering case study
							</A>
						)}
					</Show>

					<a href={props.project.link} target="_blank" rel="noopener noreferrer">
						{props.project.linkLabel}
					</a>
					<Show when={props.project.privateSource}>
						<span>Private repository</span>
					</Show>
					<Show when={props.project.source}>
						<a href={props.project.source} target="_blank" rel="noopener noreferrer">
							Source
						</a>
					</Show>
				</div>
			</div>
		</article>
	);
}

function Projects() {
	return (
		<section id="projects" class="section" aria-labelledby="projects-heading">
			<h2 id="projects-heading" class="section-heading">
				Projects
			</h2>
			<div class="card-list">
				<For each={projectData}>{(project) => <ProjectCard project={project} />}</For>
			</div>
		</section>
	);
}

export default Projects;

export function ProjectFacts(props) {
	return (
		<>
			<dl class="metrics">
				<For each={props.metrics ?? props.project.metrics}>
					{([value, label]) => (
						<div>
							<dt>{label}</dt>
							<dd>{value}</dd>
						</div>
					)}
				</For>
			</dl>
			<ul class="chips" aria-label="Technologies">
				<For each={props.project.tech}>{(tech) => <li class="chip">{tech}</li>}</For>
			</ul>
		</>
	);
}
