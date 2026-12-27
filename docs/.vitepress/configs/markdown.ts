import { transformerTwoslash } from "@shikijs/vitepress-twoslash";
import type { MarkdownOptions } from 'vitepress';
import footnote from 'markdown-it-footnote'; // 脚注 https://blog.csdn.net/gitblog_00080/article/details/139368750

// https://raw.gitcode.com/loveagri/pic/raw/main/2024-02-21/22/v2-28402152865d950ef51bb8befd7da255_1440w_20240221222249.png
const CDN_PREFIX = 'https://raw.gitcode.com/loveagri/pic/raw/main/';

function joinUrl(base: string, ...segments: string[]) {
	// 保证 base 末尾带 /，让 URL 把最后一段当作目录
	const baseDir = base.endsWith('/') ? base : base + '/';

	const relative = segments
		.map(s => s.trim().replace(/^\/+/, ''))
		.filter(Boolean)
		.join('/')
		.replace(/\/+/g, '/');

	return new URL(relative, baseDir).href;
}

export const markdown: MarkdownOptions = {
	// Shiki主题, 所有主题参见: https://github.com/shikijs/shiki/blob/main/docs/themes.md
	theme: 'one-dark-pro',// ayu-dark one-dark-pro
	container: {
		tipLabel: '提示',
		warningLabel: '警告',
		dangerLabel: '危险',
		infoLabel: '信息',
		detailsLabel: '详细信息'
	},

	lineNumbers: true,
	math: true,
	image: {
		lazyLoading: true
	},
	// 代码块高亮，现在版本是2，vitepress升级到2后，transformerTwoslash需要升级
	codeTransformers: [transformerTwoslash()],
	config: (md) => {
		md.use(footnote);

		// 图片CDN加速
		const defaultRender = md.renderer.rules.image;
		md.renderer.rules.image = function (tokens, idx, options, env, self) {

			const token = tokens[idx];

			const src = token.attrGet('src');
			if (src && !src.startsWith('http')) {
				token.attrSet('src', joinUrl(CDN_PREFIX, src));
			}
			return defaultRender?.(tokens, idx, options, env, self) || '';
		};

		// 在所有文档的<h1>标签后添加<ArticleMetadata/>组件
		// md.renderer.rules.heading_close = (tokens, idx, options, env, slf) => {
		// 	let htmlResult = slf.renderToken(tokens, idx, options);
		// 	if (tokens[idx].tag === 'h1') htmlResult += `\n<ClientOnly><ArticleMetadata v-if="($frontmatter?.aside ?? true) && ($frontmatter?.showArticleMetadata ?? true)" :article="$frontmatter" /></ClientOnly>`;
		// 	return htmlResult;
		// }
	},
};




