import type { HeadConfig } from 'vitepress';

export const head: HeadConfig[] = [
	['meta', { name: 'application-name', content: '产业学院 讲义' }],
	['meta', { name: 'apple-mobile-web-app-title', content: '产业学院' }],
	['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
	['meta', { name: 'msapplication-TileColor', content: '#3eaf7c' }],
	['meta', { name: 'theme-color', content: '#646cff' }],
	['meta', { name: 'HandheldFriendly', content: 'True' }],
	['meta', { name: 'MobileOptimized', content: '320' }],
	['link', { rel: 'icon', href: '/assets/favicon.png' }],
];
