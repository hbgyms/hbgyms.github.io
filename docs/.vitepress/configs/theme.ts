import type { DefaultTheme } from 'vitepress'
import nav from '../scripts/nav'
import { notFound } from "./notFound"
import sidebar from "../scripts/sidebar"
import { localSearchOptions } from './search/local-search'

export const themeConfig: DefaultTheme.Config = {
	logo: '/logo.png',
	nav: [...nav()],
	sidebar: sidebar(),
	notFound,

	outline: {
		label: '目录', // 右侧大纲标题文本配置
		level: [2, 4],
		// level: 'deep', // 右侧大纲标题层级
	},

	socialLinks: [
		{ icon: 'github', link: 'https://github.com/loveagri', ariaLabel: 'github' },
		// { icon: 'gitlab', link: 'https://gitlab.com/iswant', ariaLabel: 'gitlab' },
		{ icon: 'gitee', link: 'https://gitee.com/loveagri', ariaLabel: 'gitee' }
	],
	search: {
		// provider: 'algolia',  //https://dashboard.algolia.com/apps/4OY6VO2E9N/launchpad/import-data
		// options: algoliaSearchOptions,
		provider: 'local',
		options: localSearchOptions,
	},

	// 编辑链接配置
	// editLink: {
	// 	pattern: 'https://github.com/loveagri/vp/edit/master/docs/:path',
	// 	text: '不妥之处，请指正'
	// },
	lastUpdated: {
		text: 'Updated At',
		formatOptions: {
			dateStyle: 'medium',
			timeStyle: 'medium',
			hourCycle: 'h24'
		},
	},

	// 文档页脚文本配置
	docFooter: {
		prev: '上一篇',
		next: '下一篇'
	},


	// 自定义扩展: 文章元数据配置
	// @ts-ignore
	articleMetadataConfig: {
		author: 'Loveagri', // 文章全局默认作者名称
		authorLink: '/about/me', // 点击作者名时默认跳转的链接
		showViewCount: false, // 是否显示文章阅读数, 需要在 docs/.vitepress/theme/api/config.js 及 interface.js 配置好相应 API 接口
	},
	// 自定义扩展: 文章版权配置
	copyrightConfig: {
		license: '署名-相同方式共享 4.0 国际 (CC BY-SA 4.0)',
		licenseLink: 'http://creativecommons.org/licenses/by-sa/4.0/'
	},
	// 自定义扩展: 评论配置
	commentConfig: {
		type: 'gitalk',
		showComment: true // 是否显示评论
	},

	// 自定义扩展: 页脚配置
	footerConfig: {
		showFooter: true, // 是否显示页脚
		icpRecordCode: '冀ICP备19024518号', // ICP备案号
		publicSecurityRecordCode: '京公网安备11010802043456', // 联网备案号
		copyright: `Copyright © 2020-${new Date().getFullYear()} Loveagri` // 版权信息
	}
}
