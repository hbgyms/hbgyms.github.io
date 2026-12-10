import path from 'node:path';
import { writeFileSync } from 'node:fs';
import { Feed } from 'feed';
import type { SiteConfig } from 'vitepress';
import { createContentLoader } from 'vitepress';

const siteUrl = 'https://vitejs.dev';
const blogUrl = `${siteUrl}/blog`;

export const buildEnd = async (config: SiteConfig): Promise<void> => {
	const feed = new Feed({
		title: 'Vite',
		description: '河北工艺美术 蔚县文化旅游产业学院 计算机应用技术 讲义',
		id: blogUrl,
		link: blogUrl,
		language: 'en',
		image: 'https://vitejs.dev/og-image.png',
		favicon: '/favicon.png',
		copyright: 'Copyright © 2019-present Evan You & Vite Contributors',
	});

	const posts = await createContentLoader('single/blog/*.md', {
		excerpt: true,
		render: true,
	}).load();

	posts.sort(
		(a, b) =>
			+new Date(b.frontmatter.date as string) -
			+new Date(a.frontmatter.date as string),
	);

	for (const { url, excerpt, frontmatter, html } of posts) {
		feed.addItem({
			title: frontmatter.title,
			id: `${siteUrl}${url}`,
			link: `${siteUrl}${url}`,
			description: excerpt,
			content: html,
			author: [
				{
					name: frontmatter.author.name,
				},
			],
			date: frontmatter.date,
		});
	}

	writeFileSync(path.join(config.outDir, 'blog.rss'), feed.rss2());
};
