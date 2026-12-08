<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const isScrolled = ref(false);
const scrollProgress = ref(0);
const activeSection = ref<string>('');
const navbarCollapseRef = ref<HTMLElement | null>(null);
const togglerRef = ref<HTMLButtonElement | null>(null);

const sectionIds = ['o-kapele', 'koncerty', 'hudba', 'galerie', 'kontakt'];

const updateScrollState = () => {
				const scrollTop = window.scrollY;
				isScrolled.value = scrollTop > 50;

				const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
				scrollProgress.value = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

				const scrollOffset = scrollTop + 140;
				let current = '';

				for (const id of sectionIds) {
								const el = document.getElementById(id);
								if (el && el.offsetTop <= scrollOffset) {
												current = id;
								}
				}

				activeSection.value = current;
};

const closeMobileMenu = () => {
				if (navbarCollapseRef.value?.classList.contains('show')) {
								navbarCollapseRef.value.classList.remove('show');
								togglerRef.value?.setAttribute('aria-expanded', 'false');
				}
};

onMounted(() => {
				updateScrollState();
				window.addEventListener('scroll', updateScrollState, { passive: true });
});

onUnmounted(() => {
				window.removeEventListener('scroll', updateScrollState);
});
</script>

<template>
				<nav
								class="navbar navbar-expand-lg navbar-dark fixed-top transition-navbar"
								:class="{ 'navbar-scrolled': isScrolled }"
				>
								<div class="container">
												<a class="navbar-brand tracking-wide fw-bold" href="#" @click="closeMobileMenu">1VISH</a>
												<button
																ref="togglerRef"
																class="navbar-toggler border-0 shadow-none"
																type="button"
																data-bs-toggle="collapse"
																data-bs-target="#navbarNav"
																aria-controls="navbarNav"
																aria-expanded="false"
																aria-label="Přepnout navigaci"
												>
																<span class="navbar-toggler-icon"></span>
												</button>
												<div ref="navbarCollapseRef" class="collapse navbar-collapse justify-content-end" id="navbarNav">
																<ul class="navbar-nav fw-light text-uppercase small ls-2">
																				<li class="nav-item">
																								<a class="nav-link" :class="{ active: activeSection === 'o-kapele' }" href="#o-kapele" @click="closeMobileMenu">O kapele</a>
																				</li>
																				<li class="nav-item">
																								<a class="nav-link" :class="{ active: activeSection === 'koncerty' }" href="#koncerty" @click="closeMobileMenu">Koncerty</a>
																				</li>
																				<li class="nav-item">
																								<a class="nav-link" :class="{ active: activeSection === 'hudba' }" href="#hudba" @click="closeMobileMenu">Hudba</a>
																				</li>
																				<li class="nav-item">
																								<a class="nav-link" :class="{ active: activeSection === 'galerie' }" href="#galerie" @click="closeMobileMenu">Fotogalerie</a>
																				</li>
																				<li class="nav-item">
																								<a class="nav-link" :class="{ active: activeSection === 'kontakt' }" href="#kontakt" @click="closeMobileMenu">Kontakt</a>
																				</li>
																</ul>
												</div>
								</div>

								<div
												class="scroll-progress-bar"
												:class="{ visible: isScrolled }"
												:style="{ width: `${scrollProgress}%` }"
								></div>
				</nav>
</template>

<style scoped>
.transition-navbar {
				background: transparent;
				border-bottom: 1px solid transparent !important;
				transition: all 0.4s ease-in-out;
				padding: 1.5rem 0;
}

.navbar-scrolled {
				background: rgba(9, 9, 11, 0.86) !important;
				backdrop-filter: blur(12px);
				border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
				padding: 0.8rem 0;
}

.nav-link {
				position: relative;
				text-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
				transition: color 0.3s ease, text-shadow 0.3s ease;
}

.navbar-brand {
				text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
				transition: transform 0.3s ease;
}

.navbar-scrolled .nav-link,
.navbar-scrolled .navbar-brand {
				text-shadow: none;
}

.nav-link:hover,
.nav-link.active {
				color: #fff !important;
				text-shadow: 0 0 12px rgba(225, 29, 72, 0.55);
}

@media (min-width: 992px) {
				.nav-link.active::after {
								content: '';
								position: absolute;
								left: 0.5rem;
								right: 0.5rem;
								bottom: 2px;
								height: 2px;
								background-color: var(--brand-red, #e11d48);
								border-radius: 1px;
				}
}

.scroll-progress-bar {
				position: absolute;
				left: 0;
				bottom: -1px;
				height: 2px;
				background: linear-gradient(90deg, var(--brand-red, #e11d48) 0%, var(--brand-amber, #f59e0b) 100%);
				opacity: 0;
				transition: opacity 0.3s ease;
				pointer-events: none;
}

.scroll-progress-bar.visible {
				opacity: 1;
}

@media (max-width: 991px) {
				.navbar-collapse {
								background: rgba(9, 9, 11, 0.96);
								backdrop-filter: blur(12px);
								margin-top: 10px;
								padding: 20px;
								border-radius: 8px;
								border: 1px solid rgba(255, 255, 255, 0.08);
				}
}
</style>
