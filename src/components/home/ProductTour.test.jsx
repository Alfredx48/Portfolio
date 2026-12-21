import { cleanup, fireEvent, render, screen } from '@solidjs/testing-library';
import { afterEach, expect, it } from 'vitest';
import projectData from '../../data/projectData';
import ProductTour from './ProductTour';

afterEach(cleanup);

it.each(projectData.filter((project) => project.study))(
	'shows each $name screenshot with its matching caption and full-size link',
	({ study }) => {
		render(() => <ProductTour screens={study.screens} />);
		for (const slide of study.screens) {
			expect(screen.getByRole('img', { name: slide.alt })).toHaveAttribute('src', slide.src);
			expect(screen.getByRole('link', { name: /Open full size/ })).toHaveAttribute('href', slide.src);
			expect(screen.getByText(slide.text)).toBeVisible();
			expect(screen.getByRole('button', { name: slide.label })).toHaveAttribute('aria-pressed', 'true');
			fireEvent.click(screen.getByRole('button', { name: /Next|Start over/ }));
		}
		expect(screen.getByText(study.screens[0].title)).toBeVisible();
		fireEvent.click(screen.getByRole('button', { name: study.screens[1].label }));
		expect(screen.getByText(study.screens[1].title)).toBeVisible();
	}
);
