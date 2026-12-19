import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import './styles/index.css';
import '@arco-design/web-vue/dist/arco.css';
import NpmBadge from '@/theme/components/NpmBadge.vue';
import MyLayout from './MyLayout.vue';

/** @type {import('vitepress').Theme} */
export default {
	extends: DefaultTheme,
	Layout: MyLayout,

	enhanceApp({ app, router, siteData }) {
		app.component('NpmBadge', NpmBadge);

		if (typeof window !== 'undefined') {
			const STORAGE_KEY = 'vitepress-theme-appearance';

			const savedMode = window.localStorage.getItem(STORAGE_KEY);
			const initialDark =
				savedMode === 'dark'
					? true
					: savedMode === 'light'
						? false
						: true;

			document.documentElement.classList.toggle('dark', initialDark);

			window.localStorage.setItem(
				STORAGE_KEY,
				initialDark ? 'dark' : 'light'
			);
		}
	}
} satisfies Theme;
