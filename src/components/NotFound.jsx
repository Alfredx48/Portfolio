import { A } from '@solidjs/router';
import { onMount } from 'solid-js';

function NotFound() {
	onMount(() => (document.title = 'Not found | Alfred Shaheen'));

	return (
		<section class="page not-found">
			<h1 class="page-title">Page not found</h1>
			<p>This link may be out of date. You can find my projects on the homepage.</p>
			<A href="/" class="btn">
				Back home
			</A>
		</section>
	);
}

export default NotFound;
