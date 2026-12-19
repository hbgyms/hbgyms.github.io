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
				// 不显示当前文件，只保留当前文件的上级目录/分组。
				const parents = chain.slice(0, -1)

				parents.forEach((item) => {
					result.push({
						text: item.text,
						link: item.link ? normalizePath(item.link) : undefined,
					})
				})

				return result
			}
		}

		// 侧边栏匹配失败时，只显示 URL 的上级目录，不显示当前文件名。
		const segments = currentPath.split("/").filter(Boolean)
		const parentSegments = segments.slice(0, -1)

		parentSegments.forEach((segment, index) => {
			const link = `/${parentSegments.slice(0, index + 1).join("/")}/`

			result.push({
				text: titleFromPath(segment),
				link,
			})
		})

		return result
	})

	function go(link?: string, event?: MouseEvent) {
		if (!link) return

		// 保留 Ctrl / Command / Shift / Alt + 点击，以及鼠标右键打开新标签页的行为。
		if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)) {
			return
		}

		event?.preventDefault()
		router.go(link)
	}
</script>

<template>
	<nav class="breadcrumb" aria-label="面包屑导航">
		<template v-for="(crumb, index) in crumbs" :key="`${crumb.text}-${index}`">
			<a v-if="crumb.link" :href="crumb.link" class="breadcrumb-link" @click="go(crumb.link, $event)">
				{{ crumb.text }}
			</a>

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
		width: calc(100% + 25px);
		margin: -35px 0 18px -25px;
		padding: 0;
		font-size: 14px;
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

	@media (max-width: 768px) {
		.breadcrumb {
			width: 100%;
			margin: 0 0 14px;
			font-size: 12px;
		}

		.breadcrumb-separator {
			margin: 0 6px;
		}
	}
</style>
