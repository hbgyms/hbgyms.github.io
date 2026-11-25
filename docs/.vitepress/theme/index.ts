import type {Theme} from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './styles/vars.css'
import './styles/custom.css'
import '@arco-design/web-vue/dist/arco.css';
import NpmBadge from './components/NpmBadge.vue'
import MyHTML from './components/MyHTML.vue'
import ArticleMetadata from './components/ArticleMetadata.vue'
import MyLayout from './MyLayout.vue';


/** @type {import('vitepress').Theme} */
export default {
	extends: DefaultTheme,
	Layout: MyLayout,
	enhanceApp({app, router, siteData}) {
		// app.component('ArticleMetadata', ArticleMetadata)
		app.component('NpmBadge', NpmBadge)
		app.component('MyHTML', MyHTML)
	},
} satisfies Theme

