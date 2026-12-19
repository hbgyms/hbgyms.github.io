<template>
	<Layout>
		<template #doc-before>
			<Breadcrumb />
		</template>

		<template #layout-bottom>
			<Footer
				v-if="!hasSidebar && (theme.footerConfig?.showFooter ?? true) && (frontmatter?.showFooter ?? true)" />
		</template>
	</Layout>
</template>

<script setup lang="ts">
	import DefaultTheme from "vitepress/theme"
	import { computed } from "vue"
	import { useData } from "vitepress"
	import Footer from "./components/layout/Footer.vue"
	import Breadcrumb from "@/theme/components/Breadcrumb.vue"

	const { Layout } = DefaultTheme
	const { page, theme, frontmatter } = useData()

	const hasSidebar = computed(() => {
		return frontmatter.value.layout !== "home"
	})
</script>
