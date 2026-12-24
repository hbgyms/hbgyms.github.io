<script setup lang="ts">
	import { computed, ref, watch, nextTick } from "vue"
	import { useData, useRouter } from "vitepress"
	const { frontmatter } = useData()

	interface Crumb {
		text: string
		link?: string
		current?: boolean
	}

	const { page } = useData()
	const router = useRouter()

	// 兜底映射。
	// 扫描结果无法自动注入时，可直接在这里补充。
	// 注意：key 必须以 / 开头并以 / 结尾。
	const manualDirectoryTitles: Record<string, string> = {
		"/cyber-security/": "网络安全",
		"/frontend/": "前端",
		"/frontend/css/": "CSS",
		"/frontend/html/": "HTML",
		"/git/": "Git",
		"/mathematics/": "数学",
		"/network/": "网络基础",
	}

	const directoryTitleMap = ref<Record<string, string>>({
		...manualDirectoryTitles,
	})

	// 每个目录页面读取到的第一个 h1。
	const h1Map = ref<Record<string, string>>({})

	function normalizePath(path: string) {
		if (!path || path === "/") return "/"
		return path.endsWith("/") ? path : `${path}/`
	}

	function titleFromDirectory(directorySegment: string) {
		return decodeURIComponent(directorySegment)
			.replace(/\.html$/i, "")
			.replace(/[-_]+/g, " ")
	}

	function getDirectorySegments(relativePath?: string) {
		if (!relativePath) return []

		const segments = relativePath.split("/").filter(Boolean)
		const last = segments[segments.length - 1] || ""

		// 普通文件和 index.md 都不显示文件名，只保留目录层级。
		if (last.endsWith(".md") || last.endsWith(".html")) {
			return segments.slice(0, -1)
		}

		return segments
	}

	function getDirectoryPath(segments: string[], index: number) {
		return `/${segments.slice(0, index + 1).join("/")}/`
	}

	function getH1FromDocument() {
		const article = document.querySelector(".vp-doc article, .vp-doc .vp-doc, main article, main")

		const h1 = article?.querySelector("h1")
		return h1?.textContent?.trim() || ""
	}

	function parseFrontmatter(content: string) {
		const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
		if (!match) return {}

		const result: Record<string, string> = {}

		for (const rawLine of match[1].split(/\r?\n/)) {
			const line = rawLine.trim()
			if (!line || line.startsWith("#")) continue

			const colonIndex = line.indexOf(":")
			if (colonIndex === -1) continue

			const key = line.slice(0, colonIndex).trim()
			let value = line.slice(colonIndex + 1).trim()

			if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
				value = value.slice(1, -1)
			}

			result[key] = value
		}

		return result
	}

	function getTitleFromMarkdown(content: string) {
		const frontmatter = parseFrontmatter(content)

		// 优先级：barName > title > 第一个 h1。
		return (
			frontmatter.barName?.trim() || frontmatter.title?.trim() || content.match(/^#\s+(.+)$/m)?.[1]?.trim() || ""
		)
	}

	async function readIndexFromSource(directoryPath: string) {
		try {
			const url = `${import.meta.env.BASE_URL}${directoryPath}index.md`
			const response = await fetch(url)

			if (!response.ok) return ""

			const content = await response.text()
			return getTitleFromMarkdown(content)
		} catch {
			return ""
		}
	}

	async function readIndexFromPage(directoryPath: string) {
		try {
			const url = `${import.meta.env.BASE_URL}${directoryPath}`
			const response = await fetch(url)

			if (!response.ok) return ""

			const html = await response.text()
			const doc = new DOMParser().parseFromString(html, "text/html")

			const h1 = doc.querySelector(".vp-doc article h1, article h1, main h1")?.textContent?.trim()

			return h1 || ""
		} catch {
			return ""
		}
	}

	async function loadDirectoryTitle(directoryPath: string) {
		if (!directoryPath || directoryPath === "/") return
		if (directoryTitleMap.value[directoryPath]) return

		// 优先尝试原始 Markdown。
		let title = await readIndexFromSource(directoryPath)

		// 原始 Markdown 取不到时，读取目录页面渲染后的 h1。
		if (!title) {
			title = await readIndexFromPage(directoryPath)
		}

		if (title) {
			directoryTitleMap.value = {
				...directoryTitleMap.value,
				[directoryPath]: title,
			}
		}
	}

	async function loadAllDirectoryTitles() {
		const segments = getDirectorySegments(page.value.relativePath)
		const paths = segments.map((_, index) => getDirectoryPath(segments, index))

		for (const path of paths) {
			await loadDirectoryTitle(path)
		}
	}

	watch(
		() => page.value.relativePath,
		async () => {
			await nextTick()

			// 当前目录页面的 h1 立即作为结果。
			const currentH1 = getH1FromDocument()
			const segments = getDirectorySegments(page.value.relativePath)

			if (currentH1 && segments.length) {
				const currentPath = getDirectoryPath(segments, segments.length - 1)

				h1Map.value = {
					...h1Map.value,
					[currentPath]: currentH1,
				}

				// 如果 index.md 没有 barName/title，也用页面 h1。
				if (!directoryTitleMap.value[currentPath]) {
					directoryTitleMap.value = {
						...directoryTitleMap.value,
						[currentPath]: currentH1,
					}
				}
			}

			await loadAllDirectoryTitles()
		},
		{ immediate: true },
	)

	const crumbs = computed(() => {
		const result: Crumb[] = [
			{
				text: "首页",
				link: "/",
			},
		]

		try {
			const segments = getDirectorySegments(page.value.relativePath)

			if (!segments.length) {
				return result
			}

			segments.forEach((segment, index) => {
				const isLastDirectory = index === segments.length - 1
				const directoryPath = getDirectoryPath(segments, index)

				const title =
					directoryTitleMap.value[directoryPath] || h1Map.value[directoryPath] || titleFromDirectory(segment)

				result.push({
					text: title,
					link: isLastDirectory ? undefined : directoryPath,
					current: isLastDirectory,
				})
			})
		} catch (error) {
			console.error("面包屑生成失败：", error)
		}

		return result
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
	<nav class="breadcrumb" aria-label="面包屑导航" v-if="!!frontmatter.Breadcrumb">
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
