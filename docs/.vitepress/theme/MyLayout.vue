<template>
	<Layout>
		<!--		<template #doc-footer-before>-->
		<!--			<Copyright-->
		<!--				v-if="(frontmatter?.aside ?? true) && (frontmatter?.showArticleMetadata ?? true) && !(frontmatter.authorLink)"-->
		<!--				:key="md5(page.relativePath)"/>-->
		<!--		</template>-->
		<template #layout-bottom>
			<Footer
				v-if="!hasSidebar && (theme.footerConfig?.showFooter ?? true) && (frontmatter?.showFooter ?? true)" />
		</template>
	</Layout>
</template>

<script setup>
import DefaultTheme from 'vitepress/theme'
import { computed } from 'vue'
import { useData } from 'vitepress'
import Footer from './components/layout/Footer.vue'

const { Layout } = DefaultTheme
const { page, theme, frontmatter } = useData()
console.log(frontmatter, 45)
const hasSidebar = computed(() => {
	return frontmatter.value.layout !== 'home'
})
</script>
