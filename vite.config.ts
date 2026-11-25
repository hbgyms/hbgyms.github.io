import {defineConfig} from 'vite';
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite';
import {ArcoResolver} from 'unplugin-vue-components/resolvers';

export default defineConfig({
	ssr: {noExternal: ['@arco-design/web-vue']},
	plugins: [
		// vue(),
		Components({
			dirs: ['.vitepress/theme/components'],
			include: [/\.vue$/],
			resolvers: [ArcoResolver({sideEffect: true, resolveIcons: true})]
		}),
		AutoImport({
			resolvers: [ArcoResolver()],
		}),
	],
});

