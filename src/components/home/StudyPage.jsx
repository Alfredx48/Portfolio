import { useParams } from '@solidjs/router';
import { Show } from 'solid-js';
import projectData from '../../data/projectData';
import NotFound from '../NotFound';
import CaseStudy from './CaseStudy';

export default function StudyPage() {
	const params = useParams();
	const project = () => projectData.find((item) => item.study?.slug === params.slug);
	return (
		<Show keyed when={project()} fallback={<NotFound />}>
			{(item) => <CaseStudy project={item} study={item.study} />}
		</Show>
	);
}
