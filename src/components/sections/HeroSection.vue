<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

const scrollY = ref(0);
const reducedMotion = ref(false);
let rafId: number | null = null;

const updateScroll = () => {
				scrollY.value = window.scrollY;
				rafId = null;
};

const onScroll = () => {
				if (reducedMotion.value) return;
				if (window.scrollY > window.innerHeight * 1.3) return;
				if (rafId === null) {
								rafId = requestAnimationFrame(updateScroll);
				}
};

const bgStyle = computed(() => {
				if (reducedMotion.value) return {};
				const offset = Math.min(scrollY.value * 0.32, 260);
				return {
								transform: `translate3d(0, ${offset}px, 0) scale(1.08)`
				};
});

const contentStyle = computed(() => {
				if (reducedMotion.value) return {};
				const offset = Math.min(scrollY.value * 0.16, 120);
				const opacity = Math.max(0, 1 - scrollY.value / 520);
				return {
								transform: `translate3d(0, ${offset}px, 0)`,
								opacity
				};
});

const cueStyle = computed(() => {
				if (reducedMotion.value) return {};
				return {
								opacity: Math.max(0, 1 - scrollY.value / 180)
				};
});

onMounted(() => {
				reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
				window.addEventListener('scroll', onScroll, { passive: true });
});

onUnmounted(() => {
				window.removeEventListener('scroll', onScroll);
				if (rafId !== null) cancelAnimationFrame(rafId);
});
</script>

<template>
				<div class="hero-section d-flex align-items-center justify-content-center text-center position-relative overflow-hidden">
								<div class="hero-bg position-absolute w-100 h-100" :style="bgStyle"></div>
								<div class="overlay-gradient position-absolute w-100 h-100"></div>

								<div class="container position-relative z-2 hero-content" :style="contentStyle">
												<h1 class="display-1 fw-black text-uppercase mb-3 text-shadow hero-title">1VISH</h1>
												<p class="lead fw-light ls-3 text-uppercase mb-5 text-shadow">Oficiální stránky příbramské rockové kapely</p>
												<a href="#koncerty" class="btn btn-outline-light rounded-0 px-5 py-3 text-uppercase ls-2 fw-bold hero-cta">
																Nejbližší akce
												</a>
								</div>

								<a
												href="#o-kapele"
												class="scroll-cue position-absolute z-2 text-decoration-none"
												:style="cueStyle"
												aria-label="Posunout dolů na O kapele"
								>
												<span class="scroll-line"></span>
												<i class="bi bi-chevron-down"></i>
								</a>
				</div>
</template>

<style scoped>
.hero-section {
				min-height: 100vh;
				background-color: var(--bg-base, #09090b);
}

.hero-bg {
				inset: 0;
				background: url('@/assets/image/header.jpg') no-repeat center center;
				background-size: cover;
				transform: scale(1.08);
				will-change: transform;
}

.overlay-gradient {
				inset: 0;
				background: linear-gradient(
								to bottom,
								rgba(9, 9, 11, 0.58) 0%,
								rgba(9, 9, 11, 0.14) 26%,
								rgba(9, 9, 11, 0.22) 55%,
								rgba(9, 9, 11, 0.84) 88%,
								var(--bg-base, #09090b) 100%
				);
}

.hero-title {
				letter-spacing: 0.06em;
				animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-content p {
				animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.12s both;
}

.hero-cta {
				animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;
				box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
				transition: all 0.3s ease;
}

.hero-cta:hover {
				background-color: var(--brand-red, #e11d48);
				border-color: var(--brand-red, #e11d48);
				color: #fff;
				box-shadow: 0 0 28px rgba(225, 29, 72, 0.45);
				transform: translateY(-2px);
}

.text-shadow {
				text-shadow: 0 4px 18px rgba(0, 0, 0, 0.85);
}

.scroll-cue {
				bottom: 24px;
				left: 50%;
				transform: translateX(-50%);
				display: flex;
				flex-direction: column;
				align-items: center;
				color: rgba(244, 244, 245, 0.7);
				transition: color 0.25s ease;
				animation: cueBounce 2.2s ease-in-out infinite;
}

.scroll-cue:hover {
				color: #fff;
}

.scroll-line {
				width: 1px;
				height: 22px;
				background: linear-gradient(to bottom, transparent, rgba(244, 244, 245, 0.75));
				margin-bottom: 2px;
}

@keyframes heroFadeUp {
				from { opacity: 0; transform: translateY(18px); }
				to { opacity: 1; transform: translateY(0); }
}

@keyframes cueBounce {
				0%, 100% { transform: translate(-50%, 0); }
				50% { transform: translate(-50%, 7px); }
}

@media (prefers-reduced-motion: reduce) {
				.hero-bg { transform: none; }
				.hero-title,
				.hero-content p,
				.hero-cta,
				.scroll-cue { animation: none; }
}
</style>
