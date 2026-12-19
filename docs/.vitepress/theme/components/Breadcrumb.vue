<script setup lang="ts">
	import { computed } from "vue"
	import { useData, useRouter } from "vitepress"
	import type { DefaultTheme } from "vitepress/theme"

	interface Crumb {
		text: string
		link?: string
	}

	const { page, theme } = useData()
	const router = useRouter()

	function normalizePath(path: string) {
		if (!path || path === "/") return "/"
		return path.endsWith("/") ? path : `${path}/`
	}

	function findSidebarChain(
		items: DefaultTheme.SidebarItem[],
		targetPath: string,
		parents: DefaultTheme.SidebarItem[] = [],
	): DefaultTheme.SidebarItem[] | null {
		for (const item of items) {
			const currentParents = [...parents, item]

			if (item.link && normalizePath(item.link) === targetPath) {
				return currentParents
			}

			if (item.items?.length) {
				const result = findSidebarChain(item.items, targetPath, currentParents)
				if (result) return result
			}
		}

		return null
	}

	function titleFromPath(path: string) {
		const segments = path.split("/").filter(Boolean)

		const last = segments[segments.length - 1] ?? ""

		return decodeURIComponent(last)
			.replace(/\.html$/i, "")
			.replace(/[-_]+/g, " ")
	}

	const crumbs = computed<Crumb[]>(() => {
		const currentPath = normalizePath(page.value.relativePath || router.route.path)
		const sidebar = theme.value.sidebar

		const result: Crumb[] = [
			{
				text: "首页",
				link: "/",
			},
		]

		if (currentPath === "/") {
			return result
		}

		if (Array.isArray(sidebar)) {
			const chain = findSidebarChain(sidebar, currentPath)

			if (chain?.length) {
				chain.forEach((item) => {
					result.push({
						text: item.text,
						link: item.link ? normalizePath(item.link) : undefined,
					})
				})

				const last = chain[chain.length - 1]

				// 侧边栏最后一级如果就是当前页面，不再重复添加。
				if (last.link && normalizePath(last.link) === currentPath) {
					return result
				}
			}
		}

		// 侧边栏没有匹配时，使用 URL 层级作为回退。
		const segments = currentPath.split("/").filter(Boolean)

		segments.forEach((segment, index) => {
			const link = `/${segments.slice(0, index + 1).join("/")}/`

			result.push({
				text: titleFromPath(segment),
				link: index === segments.length - 1 ? undefined : link,
			})
		})

		return result
	})
</script>

<template>
	<nav class="breadcrumb" aria-label="面包屑导航">
		<template v-for="(crumb, index) in crumbs" :key="`${crumb.text}-${index}`">
			<RouterLink v-if="crumb.link" :to="crumb.link" class="breadcrumb-link">
				{{ crumb.text }}
			</RouterLink>

			<span v-else class="breadcrumb-current">
				{{ crumb.text }}
			</span>

			<span v-if="index < crumbs.length - 1" class="breadcrumb-separator" aria-hidden="true"> / </span>
		</template>
	</nav>
</template>

<style scoped>
	.breadcrumb {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		width: 100%;
		margin: 0 0 18px;
		padding: 0;
		font-size: 13px;
		line-height: 1.5;
		color: var(--vp-c-text-3);
	}

	.breadcrumb-link {
		color: var(--vp-c-text-2);
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.breadcrumb-link:hover {
		color: var(--vp-c-brand-1);
	}

	.breadcrumb-current {
		color: var(--vp-c-text-1);
		font-weight: 500;
	}

	.breadcrumb-separator {
		margin: 0 8px;
		color: var(--vp-c-text-3);
		user-select: none;
	}
</style>
