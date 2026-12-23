import { StaticRouter, Route } from '@solidjs/router';
import { renderToString } from 'solid-js/web';
import StudyPage from '../src/components/home/StudyPage';

export function renderStudy(url) {
	return renderToString(() => (
		<StaticRouter url={url}>
			<Route path="/projects/:slug" component={StudyPage} />
		</StaticRouter>
	));
}
