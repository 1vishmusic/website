<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import SectionTitle from "@/components/SectionTitle.vue";

const photoFrameRef = ref<HTMLElement | null>(null);
const isPhotoColorized = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
				if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
								isPhotoColorized.value = true;
								return;
				}

				if (photoFrameRef.value) {
								observer = new IntersectionObserver(
												(entries) => {
																for (const entry of entries) {
																				if (entry.isIntersecting) {
																								isPhotoColorized.value = true;
																								observer?.disconnect();
																				}
																}
												},
												{ threshold: 0.35 }
								);
								observer.observe(photoFrameRef.value);
				}
});

onUnmounted(() => {
				observer?.disconnect();
});
</script>

<template>
				<div id="o-kapele" class="py-5 bg-black position-relative overflow-hidden">
								<div class="ambient-glow"></div>

								<div class="container py-5 position-relative z-2">
												<div class="row align-items-center g-5">
																<div class="col-lg-6" v-reveal>
																				<div ref="photoFrameRef" class="ratio ratio-4x3 shadow-lg position-relative overflow-hidden rounded-1">
																								<img
																												src="@/assets/image/band.jpg"
																												class="object-fit-cover rounded-1 grayscale-hover slow-transition"
																												:class="{ 'is-colorized': isPhotoColorized }"
																												alt="Kapela 1VISH"
																								>
																				</div>
																</div>
																<div class="col-lg-6" v-reveal="{ delay: 120 }">
																				<SectionTitle class="text-lg-start text-center mb-4">O kapele</SectionTitle>
																				<p class="fw-light fs-5 text-secondary text-start">
																								Jsme česká rocková kapela 1VISH pocházející z Příbrami a jejího okolí, na scéně působíme
																								teprve od začátku roku 2022. Za tu dobu už jsme ale stačili odehrát několik desítek
																								koncertů a vypustit ven několik nahrávek.
																				</p>
																				<p class="fw-light fs-5 text-secondary text-start">
																								Na koncertech vystupujeme ve složení 2 kytary, bicí a basa. Zaměřujeme se na vlastní tvorbu,
																								přičemž někdy do setu přidáme i nějaké covery. Kdy a kde hrajeme se dozvíte níže v sekci
																								Koncerty, kterou pravidelně aktualizujeme.
																				</p>
																</div>
												</div>
								</div>
				</div>
</template>

<style scoped>
.ambient-glow {
				position: absolute;
				top: 50%;
				left: 20%;
				transform: translate(-50%, -50%);
				width: 520px;
				height: 520px;
				background: radial-gradient(circle, rgba(245, 158, 11, 0.04) 0%, rgba(225, 29, 72, 0.03) 40%, transparent 70%);
				pointer-events: none;
				z-index: 1;
}

.grayscale-hover {
				filter: grayscale(100%);
				transition: filter 1.6s ease-in-out, transform 1.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.grayscale-hover.is-colorized,
.grayscale-hover:hover {
				filter: grayscale(0%);
}

.grayscale-hover:hover {
				transform: scale(1.03);
}
</style>
