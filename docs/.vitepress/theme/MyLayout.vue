<template>
	<Layout>
		<template #layout-bottom>
			<Footer
				v-if="!hasSidebar && (theme.footerConfig?.showFooter ?? true) && (frontmatter?.showFooter ?? true)" />
		</template>
	</Layout>
</template>

<script setup>
	import DefaultTheme from "vitepress/theme"
	import { computed } from "vue"
	import { useData } from "vitepress"
	import Footer from "./components/layout/Footer.vue"

	const { Layout } = DefaultTheme
	const { page, theme, frontmatter } = useData()
	const hasSidebar = computed(() => {
		return frontmatter.value.layout !== "home"
	})
</script>
