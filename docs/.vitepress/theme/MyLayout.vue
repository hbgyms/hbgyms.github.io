<template>
	<Layout>
		<template #doc-top>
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
	const { theme, frontmatter } = useData()

	const hasSidebar = computed(() => {
		return frontmatter.value.layout !== "home"
	})
</script>

<style scoped>
	:deep(.doc-top) {
		padding-left: 0;
		padding-right: 0;
		margin-left: 0;
		margin-right: 0;
	}

	:deep(.doc-top .breadcrumb) {
		margin-bottom: 18px;
	}

	@media (max-width: 768px) {
		:deep(.doc-top .breadcrumb) {
			margin-bottom: 14px;
		}
	}
</style>
