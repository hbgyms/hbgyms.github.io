<script setup lang="ts">
	import { computed, ref, watch } from "vue"
	import { useData, useRouter } from "vitepress"
	import type { DefaultTheme } from "vitepress/theme"

	interface Crumb {
		text: string
		link?: string
		current?: boolean
	}

	const { page, theme } = useData()
	const router = useRouter()

	// 保存每个目录 index.md 的标题。
	// key 是目录路径，例如 /git/
	const directoryTitleMap = ref<Record<string, string>>({})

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

			if (item.items && item.items.length) {
				const result = findSidebarChain(item.items, targetPath, currentParents)

				if (result) return result
			}
		}

		return null
	}

	function titleFromPath(path: string) {
		const segments = path.split("/").filter(Boolean)
		const last = segments[segments.length - 1] || ""

		return decodeURIComponent(last)
			.replace(/\.html$/i, "")
			.replace(/[-_]+/g, " ")
	}

	function getDirectoryPath(relativePath?: string) {
		if (!relativePath) return "/"

		const parts = relativePath.split("/").filter(Boolean)

		// git/repository.md => /git/
		// git/index.md      => /git/
		if (parts.length <= 1) return "/"

		return `/${parts.slice(0, -1).join("/")}/`
	}

	function getIndexRelativePath(directoryPath: string) {
		if (directoryPath === "/") return "index.md"
		return `${directoryPath.replace(/^\//, "")}index.md`
	}

	function getH1FromHtml(html?: string) {
		if (!html) return ""

		const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
		if (!match) return ""

		return match[1]
			.replace(/<[^>]+>/g, "")
			.replace(/&nbsp;/g, " ")
			.replace(/&amp;/g, "&")
			.replace(/&lt;/g, "<")
			.replace(/&gt;/g, ">")
			.replace(/\s+/g, " ")
			.trim()
	}

	function resolveIndexTitle(directoryPath: string): string {
		const cached = directoryTitleMap.value[directoryPath]
		if (cached) return cached

		try {
			const siteData = theme.value as any
			const pages = siteData?.pages || []
			const indexRelativePath = getIndexRelativePath(directoryPath)

			const indexPage = pages.find((item: any) => {
				const relativePath = item?.relativePath || ""
				const path = normalizePath(item?.path || "")

				return relativePath === indexRelativePath || path === directoryPath
			})

			if (!indexPage) return ""

			// 优先级 1：index.md 的 page.title。
			const pageTitle = indexPage.title?.trim()
			if (pageTitle) return pageTitle

			// 优先级 2：index.md 正文第一个 h1。
			const h1 = getH1FromHtml(indexPage.content)
			if (h1) return h1
		} catch (error) {
			console.warn("读取 index.md 标题失败：", error)
		}

		return ""
	}

	async function loadCurrentDirectoryTitle() {
		try {
			const directoryPath = getDirectoryPath(page.value.relativePath)

			if (directoryPath === "/") return

			let title = ""

			// 如果当前页就是 index.md，直接使用当前页。
			if (/index\.md$/i.test(page.value.relativePath || "")) {
				title = page.value.title?.trim() || getH1FromHtml((page.value as any).content) || "index"
			} else {
				title = resolveIndexTitle(directoryPath)
			}

			if (title) {
				directoryTitleMap.value = {
					...directoryTitleMap.value,
					[directoryPath]: title,
				}
			}
		} catch (error) {
			console.warn("加载目录标题失败：", error)
		}
	}

	watch(
		() => page.value.relativePath,
		() => {
			loadCurrentDirectoryTitle()
		},
		{ immediate: true },
	)

	const crumbs = computed(() => {
		try {
			const relativePath = page.value.relativePath || ""
			const currentRoutePath = normalizePath(router.route.path)

			console.log("breadcrumb debug", {
				relativePath,
				routePath: router.route.path,
				title: page.value.title,
			})

			const segments = relativePath.split("/").filter(Boolean)
			const currentDirectoryPath = getDirectoryPath(relativePath)

			const result: Crumb[] = [
				{
					text: "首页",
					link: "/",
				},
			]

			// 只显示目录层级，不显示普通文件名。
			const directorySegments = segments.slice(0, -1)

			if (!directorySegments.length) {
				return result
			}

			const sidebar = theme.value.sidebar
			let sidebarChain: DefaultTheme.SidebarItem[] = []

			if (Array.isArray(sidebar)) {
				const matched = findSidebarChain(sidebar, currentRoutePath)
				if (matched) {
					sidebarChain = matched
				}
			}

			directorySegments.forEach((segment, index) => {
				const isLastDirectory = index === directorySegments.length - 1
				const directoryPath = `/${directorySegments.slice(0, index + 1).join("/")}/`

				let text = titleFromPath(segment)

				const sidebarItem = sidebarChain[index]
				if (sidebarItem?.text) {
					text = sidebarItem.text
				}

				if (isLastDirectory && directoryPath === currentDirectoryPath) {
					const indexTitle = directoryTitleMap.value[directoryPath] || resolveIndexTitle(directoryPath)

					if (indexTitle) {
						text = indexTitle
					}
				}

				result.push({
					text,
					link: isLastDirectory ? undefined : directoryPath,
					current: isLastDirectory,
				})
			})

			return result
		} catch (error) {
			console.error("面包屑计算失败：", error)

			return [
				{
					text: "首页",
					link: "/",
				},
			]
		}
	})

	function go(link?: string, event?: MouseEvent) {
		if (!link) return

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

			<span v-else class="breadcrumb-current" :aria-current="crumb.current ? 'page' : undefined">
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
		color: var(--vp-c-brand-1);
		font-weight: 600;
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
