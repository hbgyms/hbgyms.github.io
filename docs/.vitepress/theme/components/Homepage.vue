<template>
	<div class="my-page">
		<div class="page-container">
			<header class="page-header">
				<div class="brand">
					<img src="/assets/logo.png" class="brand-icon" alt="" />
					<span class="brand-name">计算机应用技术</span>
				</div>

				<nav class="page-nav">
					<a href="#courses">课程体系</a>
					<a href="#gallery">专业风采</a>
				</nav>

				<button
					class="theme-switch"
					:class="{ 'is-dark': isDark }"
					type="button"
					role="switch"
					:aria-checked="isDark"
					aria-label="切换明暗主题"
					@click="toggleTheme">
					<span class="theme-icon theme-icon-light">☀</span>
					<span class="theme-icon theme-icon-dark">☾</span>
					<span class="theme-thumb"></span>
				</button>
			</header>

			<main>
				<section id="home" class="hero">
					<div class="hero-content">
						<p class="eyebrow">Hebei Arts & Crafts · Cultural Tourism Industry College</p>
						<h1>河北工艺美术职业学院<br />（文化旅游产业学院）<br />计算机应用技术专业</h1>
						<p class="description">
							面向数字文创、智慧文旅、Web 应用开发、计算机系统运维与数字内容处理等岗位，
							培养具备扎实计算机基础、较强实践能力和艺术审美素养的技术技能人才。
						</p>

						<div class="actions">
							<button class="btn btn-primary" @click="handlePrimaryClick">了解课程体系</button>
							<a class="btn btn-secondary" href="#gallery">查看专业风采</a>
						</div>

						<p v-if="message" class="tip">{{ message }}</p>
					</div>

					<div class="hero-card">
						<div class="card-title">专业信息</div>
						<div class="status-row">
							<span class="dot"></span>
							<span>计算机应用技术</span>
						</div>
						<div class="status-grid">
							<div class="status-item">
								<strong>{{ currentTime }}</strong>
								<span>当前时间</span>
							</div>
							<div class="status-item">
								<strong>产教融合</strong>
								<span>数字文创与文旅信息化</span>
							</div>
							<div class="status-item">
								<strong>岗课融通</strong>
								<span>项目化教学与实训实践</span>
							</div>
							<div class="status-item">
								<strong>全面发展</strong>
								<span>专业能力与艺术素养并重</span>
							</div>
						</div>
					</div>
				</section>

				<section id="courses" class="features">
					<h2>核心课程</h2>

					<div class="feature-grid">
						<article class="feature-card">
							<div class="feature-icon">📘</div>
							<h3>专业基础课程</h3>
							<p>
								计算机应用基础、程序设计基础、数据结构、计算机网络、
								操作系统、数据库基础、网页设计基础等，为后续专业学习奠定基础。
							</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">💻</div>
							<h3>专业核心课程</h3>
							<p>
								Web 前端应用开发、后端应用开发、数据库应用技术、
								计算机系统运维、信息安全基础、多媒体技术应用、 软件测试与项目综合实践等。
							</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">🎨</div>
							<h3>专业拓展课</h3>
							<p>
								数字图形图像处理、交互设计、UI 设计、小程序开发、
								数据分析与可视化、人工智能应用基础等，拓宽学生的职业发展方向。
							</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">📚</div>
							<h3>公共选修课</h3>
							<p>
								开设人文素养、创新创业、心理健康、劳动教育、
								信息技术应用等公共选修课程，促进学生综合素质全面发展。
							</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">🧩</div>
							<h3>专业限选课</h3>
							<p>
								结合区域数字经济和文旅产业需求，设置数字文创、
								智慧文旅、系统集成、电商运营等方向的限选课程， 强化学生的岗位适配能力。
							</p>
						</article>

						<article class="feature-card">
							<div class="feature-icon">🛠️</div>
							<h3>实习实践课</h3>
							<p>
								包括课程实训、综合项目实训、跟岗实习、顶岗实习和毕业设计等环节，
								使学生在真实项目与岗位实践中提升工程实践能力。
							</p>
						</article>
					</div>
				</section>

				<section id="gallery" class="about">
					<h2>专业风采</h2>

					<div class="carousel" @mouseenter="stopAutoPlay" @mouseleave="startAutoPlay">
						<div class="carousel-viewport">
							<div class="carousel-track" :style="{ transform: `translateX(-${activeIndex * 100}%)` }">
								<article v-for="slide in slides" :key="slide.id" class="carousel-slide">
									<div class="slide-visual" :style="{ background: slide.gradient }">
										<span class="slide-emoji">{{ slide.icon }}</span>
										<div class="slide-grid"></div>
									</div>

									<div class="slide-content">
										<p class="slide-tag">{{ slide.tag }}</p>
										<h3>{{ slide.title }}</h3>
										<p>{{ slide.description }}</p>

										<div class="slide-tags">
											<span v-for="item in slide.tags" :key="item">
												{{ item }}
											</span>
										</div>
									</div>
								</article>
							</div>
						</div>

						<button
							class="carousel-arrow carousel-prev"
							type="button"
							aria-label="上一张"
							@click="prevSlide">
							‹
						</button>

						<button
							class="carousel-arrow carousel-next"
							type="button"
							aria-label="下一张"
							@click="nextSlide">
							›
						</button>

						<div class="carousel-dots">
							<button
								v-for="(slide, index) in slides"
								:key="slide.id"
								type="button"
								:class="{ active: index === activeIndex }"
								:aria-label="`切换到第 ${index + 1} 张`"
								@click="activeIndex = index"></button>
						</div>
					</div>
				</section>
			</main>

			<footer class="page-footer">
				<p>河北工艺美术职业学院（文化旅游产业学院）计算机应用技术教研室</p>
			</footer>
		</div>
	</div>
</template>

<script setup>
	import { ref, onMounted, onBeforeUnmount } from "vue"

	const message = ref("")
	const currentTime = ref("")
	const isDark = ref(false)

	let timer = null
	let carouselTimer = null

	const slides = [
		{
			id: 1,
			icon: "💻",
			tag: "专业基础",
			title: "夯实计算机应用基础",
			description:
				"从计算机组成、操作系统、网络基础、数据库和程序设计等内容入手，建立完整的计算机知识结构，为后续项目开发和系统运维打下基础。",
			tags: ["程序设计", "计算机网络", "数据库", "操作系统"],
			gradient: "linear-gradient(135deg, #2563eb, #7c3aed)",
		},
		{
			id: 2,
			icon: "🌐",
			tag: "核心技能",
			title: "掌握 Web 应用开发能力",
			description:
				"围绕前端页面制作、后端接口开发、数据库设计、项目部署与测试等环节开展实训，使学生能够完成中小型 Web 应用系统的设计与开发。",
			tags: ["HTML/CSS", "Vue", "Node.js", "数据库"],
			gradient: "linear-gradient(135deg, #0891b2, #2563eb)",
		},
		{
			id: 3,
			icon: "🎨",
			tag: "数字文创",
			title: "融合艺术设计与数字技术",
			description:
				"依托学校工艺美术和文化旅游产业优势，将图形图像处理、UI 设计、数字内容制作与交互设计融入专业教学，形成具有文旅特色的人才培养方向。",
			tags: ["UI 设计", "图像处理", "交互设计", "数字文创"],
			gradient: "linear-gradient(135deg, #db2777, #7c3aed)",
		},
		{
			id: 4,
			icon: "🏛️",
			tag: "智慧文旅",
			title: "服务文化旅游产业数字化",
			description:
				"面向景区数字化展示、文旅信息平台、智慧导览、线上宣传和数据统计等实际需求，培养能够参与文旅信息化建设和运维服务的技术技能人才。",
			tags: ["智慧景区", "信息平台", "数字展示", "数据分析"],
			gradient: "linear-gradient(135deg, #059669, #0891b2)",
		},
	]

	const activeIndex = ref(0)

	function updateTime() {
		const now = new Date()
		currentTime.value = now.toLocaleTimeString("zh-CN", {
			hour12: false,
		})
	}

	function handlePrimaryClick() {
		message.value = "请向下查看专业课程体系和专业风采。"
		document.getElementById("courses")?.scrollIntoView({
			behavior: "smooth",
		})
	}

	function syncThemeClass() {
		document.documentElement.classList.toggle("dark", isDark.value)
		localStorage.setItem("vitepress-theme-appearance", isDark.value ? "dark" : "light")
	}

	function toggleTheme() {
		isDark.value = !isDark.value
		syncThemeClass()
	}

	function nextSlide() {
		activeIndex.value = (activeIndex.value + 1) % slides.length
	}

	function prevSlide() {
		activeIndex.value = (activeIndex.value - 1 + slides.length) % slides.length
	}

	function startAutoPlay() {
		stopAutoPlay()
		carouselTimer = setInterval(nextSlide, 5000)
	}

	function stopAutoPlay() {
		if (carouselTimer) {
			clearInterval(carouselTimer)
			carouselTimer = null
		}
	}

	onMounted(() => {
		updateTime()
		timer = setInterval(updateTime, 1000)

		const savedTheme = localStorage.getItem("vitepress-theme-appearance")

		isDark.value =
			savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)

		syncThemeClass()
		startAutoPlay()
	})

	onBeforeUnmount(() => {
		if (timer) clearInterval(timer)
		stopAutoPlay()
	})
</script>

<style scoped>
	.my-page {
		min-height: 100vh;
		color: #1e293b;
		background:
			radial-gradient(circle at 15% 10%, rgba(59, 130, 246, 0.16), transparent 32%),
			radial-gradient(circle at 85% 20%, rgba(168, 85, 247, 0.13), transparent 30%), #f8fafc;
		font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
		transition:
			background-color 0.25s ease,
			color 0.25s ease;
	}

	:global(html.dark) .my-page {
		color: #e2e8f0;
		background:
			radial-gradient(circle at 15% 10%, rgba(59, 130, 246, 0.18), transparent 32%),
			radial-gradient(circle at 85% 20%, rgba(168, 85, 247, 0.16), transparent 30%), #0f172a;
	}

	.page-container {
		width: min(1120px, calc(100% - 40px));
		margin: 0 auto;
	}

	.page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		padding: 22px 0;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 18px;
		font-weight: 700;
		white-space: nowrap;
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
		margin-left: auto;
	}

	.page-nav a {
		color: #475569;
		text-decoration: none;
		font-size: 14px;
		transition: color 0.2s;
	}

	.page-nav a:hover {
		color: #0f172a;
	}

	:global(html.dark) .page-nav a {
		color: #cbd5e1;
	}

	:global(html.dark) .page-nav a:hover {
		color: #fff;
	}

	.theme-switch {
		position: relative;
		display: inline-flex;
		align-items: center;
		width: 70px;
		height: 34px;
		padding: 0 8px;
		border: 1px solid rgba(100, 116, 139, 0.3);
		border-radius: 999px;
		background: rgba(15, 23, 42, 0.08);
		cursor: pointer;
		transition:
			background 0.25s,
			border-color 0.25s;
	}

	.theme-switch.is-dark {
		background: rgba(59, 130, 246, 0.24);
		border-color: rgba(96, 165, 250, 0.55);
	}

	.theme-icon {
		position: relative;
		z-index: 1;
		font-size: 13px;
		line-height: 1;
	}

	.theme-icon-light {
		margin-right: auto;
	}

	.theme-icon-dark {
		margin-left: auto;
	}

	.theme-thumb {
		position: absolute;
		top: 3px;
		left: 3px;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background: #fff;
		box-shadow: 0 4px 12px rgba(15, 23, 42, 0.22);
		transition: transform 0.25s ease;
	}

	.theme-switch.is-dark .theme-thumb {
		transform: translateX(36px);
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
		color: #2563eb;
		font-size: 14px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	:global(html.dark) .eyebrow {
		color: #93c5fd;
	}

	.hero h1 {
		margin: 0 0 20px;
		font-size: clamp(30px, 4.5vw, 50px);
		line-height: 1.2;
		letter-spacing: -0.04em;
	}

	.description {
		max-width: 620px;
		margin: 0 0 30px;
		color: #64748b;
		font-size: 17px;
		line-height: 1.8;
	}

	:global(html.dark) .description {
		color: #94a3b8;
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
		border-color: rgba(100, 116, 139, 0.35);
		color: #1e293b;
		background: rgba(15, 23, 42, 0.04);
	}

	.btn-secondary:hover {
		border-color: rgba(59, 130, 246, 0.55);
	}

	:global(html.dark) .btn-secondary {
		border-color: rgba(148, 163, 184, 0.3);
		color: #e2e8f0;
		background: rgba(255, 255, 255, 0.04);
	}

	.tip {
		margin: 20px 0 0;
		color: #047857;
		font-size: 14px;
	}

	:global(html.dark) .tip {
		color: #a7f3d0;
	}

	.hero-card {
		padding: 28px;
		border: 1px solid rgba(100, 116, 139, 0.2);
		border-radius: 22px;
		background: rgba(255, 255, 255, 0.72);
		box-shadow: 0 18px 45px rgba(15, 23, 42, 0.08);
		backdrop-filter: blur(14px);
	}

	:global(html.dark) .hero-card {
		border-color: rgba(148, 163, 184, 0.18);
		background: rgba(255, 255, 255, 0.06);
		box-shadow: none;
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
		color: #475569;
		font-size: 14px;
	}

	:global(html.dark) .status-row {
		color: #cbd5e1;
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
		background: rgba(241, 245, 249, 0.9);
	}

	:global(html.dark) .status-item {
		background: rgba(15, 23, 42, 0.55);
	}

	.status-item strong {
		display: block;
		margin-bottom: 6px;
		font-size: 20px;
		color: #0f172a;
	}

	:global(html.dark) .status-item strong {
		color: #fff;
	}

	.status-item span {
		color: #64748b;
		font-size: 13px;
	}

	:global(html.dark) .status-item span {
		color: #94a3b8;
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
		border: 1px solid rgba(100, 116, 139, 0.18);
		border-radius: 20px;
		background: rgba(255, 255, 255, 0.75);
		transition:
			transform 0.2s,
			border-color 0.2s,
			background 0.2s;
	}

	.feature-card:hover {
		transform: translateY(-4px);
		border-color: rgba(59, 130, 246, 0.5);
	}

	:global(html.dark) .feature-card {
		border-color: rgba(148, 163, 184, 0.16);
		background: rgba(255, 255, 255, 0.05);
	}

	:global(html.dark) .feature-card:hover {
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
		color: #64748b;
		line-height: 1.75;
	}

	:global(html.dark) .feature-card p {
		color: #94a3b8;
	}

	.carousel {
		position: relative;
		overflow: hidden;
		border: 1px solid rgba(100, 116, 139, 0.2);
		border-radius: 24px;
		background: rgba(255, 255, 255, 0.75);
	}

	:global(html.dark) .carousel {
		border-color: rgba(148, 163, 184, 0.18);
		background: rgba(255, 255, 255, 0.05);
	}

	.carousel-viewport {
		overflow: hidden;
	}

	.carousel-track {
		display: flex;
		transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.carousel-slide {
		flex: 0 0 100%;
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		min-height: 380px;
	}

	.slide-visual {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.slide-emoji {
		position: relative;
		z-index: 1;
		font-size: 92px;
		filter: drop-shadow(0 18px 30px rgba(0, 0, 0, 0.25));
	}

	.slide-grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.12) 1px, transparent 1px);
		background-size: 34px 34px;
		mask-image: radial-gradient(circle, #000 0%, transparent 72%);
	}

	.slide-content {
		padding: 48px;
	}

	.slide-tag {
		margin: 0 0 12px;
		color: #2563eb;
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	:global(html.dark) .slide-tag {
		color: #93c5fd;
	}

	.slide-content h3 {
		margin: 0 0 16px;
		font-size: clamp(24px, 3vw, 34px);
	}

	.slide-content p {
		margin: 0 0 24px;
		color: #64748b;
		line-height: 1.9;
	}

	:global(html.dark) .slide-content p {
		color: #94a3b8;
	}

	.slide-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.slide-tags span {
		padding: 7px 12px;
		border-radius: 999px;
		background: rgba(37, 99, 235, 0.1);
		color: #1d4ed8;
		font-size: 13px;
	}

	:global(html.dark) .slide-tags span {
		background: rgba(96, 165, 250, 0.14);
		color: #bfdbfe;
	}

	.carousel-arrow {
		position: absolute;
		top: 50%;
		z-index: 2;
		width: 42px;
		height: 42px;
		border: 1px solid rgba(100, 116, 139, 0.25);
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.88);
		color: #1e293b;
		font-size: 28px;
		line-height: 1;
		cursor: pointer;
		transform: translateY(-50%);
		box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12);
	}

	:global(html.dark) .carousel-arrow {
		background: rgba(15, 23, 42, 0.82);
		color: #e2e8f0;
		border-color: rgba(148, 163, 184, 0.25);
	}

	.carousel-prev {
		left: 16px;
	}

	.carousel-next {
		right: 16px;
	}

	.carousel-dots {
		position: absolute;
		left: 50%;
		bottom: 16px;
		display: flex;
		gap: 8px;
		transform: translateX(-50%);
	}

	.carousel-dots button {
		width: 9px;
		height: 9px;
		padding: 0;
		border: 0;
		border-radius: 999px;
		background: rgba(100, 116, 139, 0.38);
		cursor: pointer;
		transition:
			width 0.25s,
			background 0.25s;
	}

	.carousel-dots button.active {
		width: 26px;
		background: #2563eb;
	}

	.page-footer {
		padding: 34px 0 46px;
		border-top: 1px solid rgba(100, 116, 139, 0.18);
		color: #64748b;
		font-size: 14px;
		text-align: center;
	}

	:global(html.dark) .page-footer {
		border-top-color: rgba(148, 163, 184, 0.14);
	}

	@media (max-width: 860px) {
		.page-header {
			flex-wrap: wrap;
		}

		.page-nav {
			order: 3;
			width: 100%;
			margin-left: 0;
			overflow-x: auto;
		}

		.hero {
			grid-template-columns: 1fr;
			padding-top: 48px;
		}

		.feature-grid {
			grid-template-columns: 1fr;
		}

		.carousel-slide {
			grid-template-columns: 1fr;
		}

		.slide-visual {
			min-height: 210px;
		}

		.slide-content {
			padding: 30px 24px 48px;
		}

		.carousel-arrow {
			width: 36px;
			height: 36px;
		}
	}
</style>
