<template>
	<div class="my-page">
		<div class="page-container">
			<header class="page-header">
				<div class="brand">
					<span class="brand-icon">V</span>
					<span class="brand-name">自定义页面</span>
				</div>

				<nav class="page-nav">
					<a href="/">首页</a>
					<a href="/git">功能</a>
					<a href="#about">关于</a>
				</nav>
			</header>

			<main>
				<section id="home" class="hero">
					<div class="hero-content">
						<p class="eyebrow">VitePress Custom Page</p>
						<h1>这是一个完整的自定义网页</h1>
						<p class="description">
							该页面由 Vue 单文件组件实现，可保留 VitePress 的文件路由，
							同时隐藏默认导航栏、侧边栏和页脚。
						</p>

						<div class="actions">
							<button class="btn btn-primary" @click="handlePrimaryClick">立即体验</button>
							<a class="btn btn-secondary" href="#features">查看功能</a>
						</div>

						<p v-if="message" class="tip">{{ message }}</p>
					</div>

					<div class="hero-card">
						<div class="card-title">实时状态</div>
						<div class="status-row">
							<span class="dot"></span>
							<span>页面已成功渲染</span>
						</div>
						<div class="status-grid">
							<div class="status-item">
								<strong>{{ clickCount }}</strong>
								<span>按钮点击次数</span>
							</div>
							<div class="status-item">
								<strong>{{ currentTime }}</strong>
								<span>当前时间</span>
							</div>
						</div>
					</div>
				</section>

				<section id="features" class="features">
					<h2>核心功能</h2>

					<div class="feature-grid">
						<article class="feature-card">
							<div class="feature-icon">🧭</div>
							<h3>VitePress 路由</h3>
							<p>仍然通过 Markdown 文件或 Vue 文件生成访问路径，不需要单独配置服务器路由。</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">🎨</div>
							<h3>独立样式</h3>
							<p>所有样式写在组件的 scoped 样式中，不会轻易污染 VitePress 默认主题。</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">⚡</div>
							<h3>Vue 交互</h3>
							<p>可以直接使用 ref、computed、生命周期、接口请求等 Vue 能力。</p>
						</article>
					</div>
				</section>

				<section id="about" class="about">
					<h2>使用方式</h2>
					<div class="code-block">
						<pre><code>---
layout: false
---

&lt;script setup&gt;
import MyPage from './components/MyPage.vue'
&lt;/script&gt;

&lt;MyPage /&gt;</code></pre>
					</div>
				</section>
			</main>

			<footer class="page-footer">
				<p>© 2026 MyPage · Built with VitePress + Vue</p>
			</footer>
		</div>
	</div>
</template>

<script setup>
	import { ref, onMounted, onBeforeUnmount } from "vue"

	const clickCount = ref(0)
	const message = ref("")
	const currentTime = ref("")

	let timer = null

	function updateTime() {
		const now = new Date()
		currentTime.value = now.toLocaleTimeString("zh-CN", {
			hour12: false,
		})
	}

	function handlePrimaryClick() {
		clickCount.value += 1
		message.value = `已点击 ${clickCount.value} 次，Vue 响应式更新正常。`
	}

	onMounted(() => {
		updateTime()
		timer = setInterval(updateTime, 1000)
	})

	onBeforeUnmount(() => {
		if (timer) {
			clearInterval(timer)
		}
	})
</script>

<style scoped>
	.my-page {
		min-height: 100vh;
		background:
			radial-gradient(circle at 15% 10%, rgba(59, 130, 246, 0.18), transparent 32%),
			radial-gradient(circle at 85% 20%, rgba(168, 85, 247, 0.16), transparent 30%), #0f172a;
		color: #e2e8f0;
		font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
	}

	.page-container {
		width: min(1120px, calc(100% - 40px));
		margin: 0 auto;
	}

	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 22px 0;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 18px;
		font-weight: 700;
	}

	.brand-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		border-radius: 10px;
		background: linear-gradient(135deg, #3b82f6, #a855f7);
		color: #fff;
		font-weight: 800;
	}

	.page-nav {
		display: flex;
		gap: 24px;
	}

	.page-nav a {
		color: #cbd5e1;
		text-decoration: none;
		font-size: 14px;
		transition: color 0.2s;
	}

	.page-nav a:hover {
		color: #fff;
	}

	.hero {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: 48px;
		align-items: center;
		padding: 72px 0 90px;
	}

	.eyebrow {
		margin: 0 0 14px;
		color: #93c5fd;
		font-size: 14px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.hero h1 {
		margin: 0 0 20px;
		font-size: clamp(34px, 5vw, 56px);
		line-height: 1.15;
		letter-spacing: -0.04em;
	}

	.description {
		max-width: 620px;
		margin: 0 0 30px;
		color: #94a3b8;
		font-size: 17px;
		line-height: 1.8;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 14px;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 44px;
		padding: 0 22px;
		border-radius: 12px;
		font-size: 15px;
		font-weight: 600;
		text-decoration: none;
		cursor: pointer;
		border: 1px solid transparent;
		transition:
			transform 0.2s,
			box-shadow 0.2s,
			background 0.2s;
	}

	.btn:hover {
		transform: translateY(-2px);
	}

	.btn-primary {
		background: linear-gradient(135deg, #3b82f6, #8b5cf6);
		color: #fff;
		box-shadow: 0 14px 30px rgba(59, 130, 246, 0.28);
	}

	.btn-secondary {
		border-color: rgba(148, 163, 184, 0.3);
		color: #e2e8f0;
		background: rgba(255, 255, 255, 0.04);
	}

	.tip {
		margin: 20px 0 0;
		color: #a7f3d0;
		font-size: 14px;
	}

	.hero-card {
		padding: 28px;
		border: 1px solid rgba(148, 163, 184, 0.18);
		border-radius: 22px;
		background: rgba(255, 255, 255, 0.06);
		backdrop-filter: blur(14px);
	}

	.card-title {
		margin-bottom: 18px;
		font-size: 18px;
		font-weight: 700;
	}

	.status-row {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 24px;
		color: #cbd5e1;
		font-size: 14px;
	}

	.dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: #22c55e;
		box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.15);
	}

	.status-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 14px;
	}

	.status-item {
		padding: 16px;
		border-radius: 14px;
		background: rgba(15, 23, 42, 0.55);
	}

	.status-item strong {
		display: block;
		margin-bottom: 6px;
		font-size: 22px;
		color: #fff;
	}

	.status-item span {
		color: #94a3b8;
		font-size: 13px;
	}

	.features,
	.about {
		padding: 70px 0;
	}

	.features h2,
	.about h2 {
		margin: 0 0 34px;
		font-size: clamp(26px, 3vw, 36px);
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}

	.feature-card {
		padding: 28px;
		border: 1px solid rgba(148, 163, 184, 0.16);
		border-radius: 20px;
		background: rgba(255, 255, 255, 0.05);
		transition:
			transform 0.2s,
			border-color 0.2s;
	}

	.feature-card:hover {
		transform: translateY(-4px);
		border-color: rgba(96, 165, 250, 0.5);
	}

	.feature-icon {
		margin-bottom: 18px;
		font-size: 30px;
	}

	.feature-card h3 {
		margin: 0 0 12px;
		font-size: 19px;
	}

	.feature-card p {
		margin: 0;
		color: #94a3b8;
		line-height: 1.75;
	}

	.code-block {
		overflow-x: auto;
		padding: 24px;
		border: 1px solid rgba(148, 163, 184, 0.18);
		border-radius: 18px;
		background: #020617;
	}

	.code-block pre {
		margin: 0;
		color: #cbd5e1;
		font-size: 14px;
		line-height: 1.7;
	}

	.page-footer {
		padding: 34px 0 46px;
		border-top: 1px solid rgba(148, 163, 184, 0.14);
		color: #64748b;
		font-size: 14px;
		text-align: center;
	}

	@media (max-width: 860px) {
		.hero {
			grid-template-columns: 1fr;
			padding-top: 48px;
		}

		.feature-grid {
			grid-template-columns: 1fr;
		}

		.page-nav {
			gap: 14px;
		}
	}
</style>
