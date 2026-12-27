import { defineConfig } from 'vitepress';
import { head } from './configs/head';
import { markdown } from './configs/markdown';
import { themeConfig } from './configs/theme';
import { withMermaid } from 'vitepress-mermaid-viewer';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';



const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcIndex = path.join(__dirname, '../public/index.html');
const outIndex = path.join(__dirname, '../.vitepress/dist/index.html');


export default withMermaid(
	defineConfig({
		lang: 'zh-CN',
		title: "产业学院",
		description: '时不时记录一点点',
		// appearance: 'force-dark', #强制网站进入暗色模式，不再显示明暗切换按钮，也不会跟随系统切换

		cleanUrls: false,
		base: '',//如果你使用的是 Github（或 GitLab）页面并部署到 user.github.io/repo/，请将 base 设置为 /repo/
		outDir: '../dist',
		cacheDir: '../.cache',

		metaChunk: true,
		lastUpdated: true,
		srcExclude: ['public', 'components', 'assets'],

		head: head,
		markdown: markdown,
		themeConfig,

		rewrites: {
			'packages/:pkg/src/(.*)': ':pkg/index.md'
		},
		// 可选：在这里写 mermaid 全局配置
		mermaid: {
			theme: 'default'
		},
		build: {
			chunkSizeWarningLimit: 800
		},
		//生命周期
		// async postRender() {
		// 	console.log('\n✅ [HOOK] postRender: VitePress SSG 页面渲染完成');
		// },

		vite: {
			resolve: {
				alias: {
					'@': fileURLToPath(new URL('./', import.meta.url))
				}
			}
			// 	plugins: [
			// 		{
			// 修改主页文件
			// 			name: 'copy-index-after-ssg',
			// 			async closeBundle() {
			// 				console.log('\n✅ [HOOK] closeBundle：开始后置覆盖 index.html');
			// 				if (fs.existsSync(srcIndex)) {
			// 					// 保证输出目录存在
			// 					fs.mkdirSync(path.dirname(outIndex), { recursive: true });
			// 					fs.copyFileSync(srcIndex, outIndex);
			// 					console.log(`✅ 已复制 public/index.html 覆盖到 ${outIndex}`);
			// 				} else {
			// 					console.log(`⚠️ 找不到源文件：${srcIndex}`);
			// 				}
			// 			}
			// 		}
			// 	]
		}
	})
);
