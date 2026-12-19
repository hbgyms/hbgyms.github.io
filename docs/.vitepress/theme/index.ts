import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { h } from 'vue';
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
	},
} satisfies Theme

