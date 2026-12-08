<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { type AlbumResponse } from "@/api/GalleryController";
import SectionTitle from "@/components/SectionTitle.vue";

const props = defineProps<{
				albums?: AlbumResponse[]
}>();

// --- LOGIKA ZOBRAZOVÁNÍ (SHOW MORE) ---
const INITIAL_COUNT = 6;
const isExpanded = ref(false);

const visibleAlbums = computed(() => {
				if (!props.albums) return [];
				if (isExpanded.value) return props.albums;
				return props.albums.slice(0, INITIAL_COUNT);
});

const toggleExpand = () => {
				isExpanded.value = !isExpanded.value;

				if (!isExpanded.value) {
								nextTick(() => {
												document.getElementById('galerie')?.scrollIntoView({ behavior: 'smooth' });
								});
				}
};

// --- LIGHTBOX LOGIKA ---
const isLightboxOpen = ref(false);
const currentAlbumTitle = ref('');
const currentPhotos = ref<string[]>([]);
const activePhotoIndex = ref(0);
let touchStartX = 0;

const openGallery = (album: AlbumResponse) => {
				if (!album.photos || album.photos.length === 0) return;
				currentAlbumTitle.value = album.title;
				currentPhotos.value = album.photos;
				activePhotoIndex.value = 0;
				isLightboxOpen.value = true;
				document.body.style.overflow = 'hidden';
};

const closeGallery = () => {
				isLightboxOpen.value = false;
				document.body.style.overflow = '';
				currentPhotos.value = [];
				currentAlbumTitle.value = '';
};

const nextPhoto = () => {
				if (activePhotoIndex.value < currentPhotos.value.length - 1) activePhotoIndex.value++;
				else activePhotoIndex.value = 0;
};

const prevPhoto = () => {
				if (activePhotoIndex.value > 0) activePhotoIndex.value--;
				else activePhotoIndex.value = currentPhotos.value.length - 1;
};

const onTouchStart = (e: TouchEvent) => {
				touchStartX = e.changedTouches[0]?.screenX ?? 0;
};

const onTouchEnd = (e: TouchEvent) => {
				const touchEndX = e.changedTouches[0]?.screenX ?? 0;
				const diff = touchStartX - touchEndX;
				if (Math.abs(diff) > 45) {
								if (diff > 0) nextPhoto();
								else prevPhoto();
				}
};

const handleKeydown = (e: KeyboardEvent) => {
				if (!isLightboxOpen.value) return;
				if (e.key === 'Escape') closeGallery();
				if (e.key === 'ArrowRight') nextPhoto();
				if (e.key === 'ArrowLeft') prevPhoto();
};

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
				<div id="galerie" class="py-5 bg-darker">
								<div class="container">
												<div v-reveal>
																<SectionTitle>Fotogalerie</SectionTitle>
												</div>

												<!-- Načítací skeleton -->
												<div v-if="albums === undefined" class="row g-4 mb-5">
																<div v-for="n in 6" :key="n" class="col-md-6 col-lg-4">
																				<div class="card bg-dark border-0 h-100 shadow overflow-hidden">
																								<div class="ratio ratio-4x3 skeleton-box"></div>
																								<div class="card-body bg-dark text-center">
																												<div class="skeleton-box rounded-1 mx-auto mb-2" style="width: 65%; height: 18px;"></div>
																												<div class="skeleton-box rounded-1 mx-auto" style="width: 30%; height: 14px;"></div>
																								</div>
																				</div>
																</div>
												</div>

												<!-- Alba -->
												<div v-else-if="albums.length > 0" class="row g-4 mb-5">
																<div v-for="(album, index) in visibleAlbums" :key="`${album.title}-${index}`"
																					v-reveal="{ delay: (index % 3) * 80 }"
																					class="col-md-6 col-lg-4">
																				<div class="card bg-dark text-white border-0 h-100 shadow hover-scale overflow-hidden cursor-pointer"
																									@click="openGallery(album)">
																								<div class="ratio ratio-4x3">
																												<img :src="album.thumbnail" class="card-img-top object-fit-cover" :alt="album.title" loading="lazy">
																								</div>
																								<div class="card-body bg-dark text-center position-relative z-2">
																												<h5 class="card-title fw-bold text-uppercase mb-0 fs-6">{{ album.title }}</h5>
																												<small class="text-secondary" v-if="album.photos">{{ album.photos.length }} fotek</small>
																								</div>
																				</div>
																</div>
												</div>

												<!-- Prázdný stav -->
												<div v-else v-reveal class="text-center text-secondary py-5 border border-secondary border-opacity-25 rounded bg-dark">
																<i class="bi bi-camera fs-1 mb-3 d-block"></i>
																<p class="mb-0">Zatím zde nejsou žádná fotoalba.</p>
												</div>

												<div v-if="albums && albums.length > INITIAL_COUNT" class="text-center">
																<div class="position-relative">
																				<div v-if="!isExpanded" class="fade-overlay"></div>

																				<button @click="toggleExpand" class="btn btn-outline-light rounded-pill px-5 py-2 text-uppercase fw-bold ls-2 position-relative z-2">
																								<span v-if="!isExpanded">
																												Zobrazit starší alba <i class="bi bi-chevron-down ms-2"></i>
																								</span>
																								<span v-else>
																												Zobrazit méně <i class="bi bi-chevron-up ms-2"></i>
																								</span>
																				</button>
																</div>
												</div>

												<!-- Lightbox -->
												<div
																v-if="isLightboxOpen"
																class="lightbox-overlay"
																@click.self="closeGallery"
																@touchstart.passive="onTouchStart"
																@touchend.passive="onTouchEnd"
												>
																<div class="lightbox-topbar">
																				<span class="text-uppercase fw-bold small ls-2 text-white text-truncate">{{ currentAlbumTitle }}</span>
																				<span class="text-secondary small ms-3 flex-shrink-0">{{ activePhotoIndex + 1 }} / {{ currentPhotos.length }}</span>
																				<button class="btn-close-custom ms-4" @click="closeGallery" aria-label="Zavřít galerii">
																								<i class="bi bi-x-lg"></i>
																				</button>
																</div>

																<button class="nav-btn prev" @click.stop="prevPhoto" aria-label="Předchozí fotka">
																				<i class="bi bi-chevron-left"></i>
																</button>

																<div class="lightbox-content">
																				<img :src="currentPhotos[activePhotoIndex]" class="lightbox-img" :alt="currentAlbumTitle || 'Gallery photo'">
																</div>

																<button class="nav-btn next" @click.stop="nextPhoto" aria-label="Další fotka">
																				<i class="bi bi-chevron-right"></i>
																</button>

																<div v-if="currentPhotos.length > 1" class="lightbox-thumbs">
																				<button
																								v-for="(photo, idx) in currentPhotos"
																								:key="idx"
																								type="button"
																								class="thumb-btn"
																								:class="{ active: idx === activePhotoIndex }"
																								@click.stop="activePhotoIndex = idx"
																				>
																								<img :src="photo" alt="" loading="lazy">
																				</button>
																</div>
												</div>
								</div>
				</div>
</template>

<style scoped>
/* --- SHOW MORE STYLES --- */
.fade-overlay {
				position: absolute;
				bottom: 100%;
				left: 0;
				width: 100%;
				height: 100px;
				background: linear-gradient(to bottom, transparent, var(--bg-darker));
				pointer-events: none;
				z-index: 1;
}

/* --- LIGHTBOX STYLES --- */
.lightbox-overlay {
				position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
				background-color: rgba(0, 0, 0, 0.95); z-index: 9999;
				display: flex; flex-direction: column; align-items: center; justify-content: center;
				backdrop-filter: blur(5px);
				padding: 64px 20px 88px;
}

.lightbox-topbar {
				position: absolute; top: 0; left: 0; right: 0;
				display: flex; align-items: center; justify-content: flex-end;
				padding: 18px 28px;
				z-index: 10000;
}

.lightbox-topbar > span:first-child {
				margin-right: auto;
}

.lightbox-content {
				position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center;
}

.lightbox-img {
				max-width: 90vw; max-height: calc(100vh - 175px); object-fit: contain;
				box-shadow: 0 0 20px rgba(0,0,0,0.5); border: 1px solid #333; animation: fadeIn 0.3s ease;
}

.btn-close-custom {
				background: none; border: none; color: #fff; font-size: 1.8rem;
				cursor: pointer; transition: transform 0.2s, color 0.2s; padding: 0; line-height: 1;
}
.btn-close-custom:hover { color: var(--brand-red, #e11d48); transform: scale(1.1); }

.nav-btn {
				position: absolute; top: 50%; transform: translateY(-50%);
				background: rgba(255, 255, 255, 0.05); border: none; color: #fff;
				font-size: 2rem; padding: 10px 15px; cursor: pointer; border-radius: 5px;
				transition: all 0.2s; z-index: 10000;
}
.nav-btn:hover { background: rgba(255, 255, 255, 0.2); color: var(--brand-red, #e11d48); }
.nav-btn.prev { left: 20px; }
.nav-btn.next { right: 20px; }

.lightbox-thumbs {
				position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
				display: flex; gap: 8px; max-width: 90vw; overflow-x: auto; padding: 6px 10px;
				background: rgba(15, 15, 15, 0.75); border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);
				z-index: 10000;
}

.thumb-btn {
				width: 50px; height: 36px; padding: 0; border: 2px solid transparent;
				border-radius: 4px; overflow: hidden; opacity: 0.5; cursor: pointer;
				background: #000; flex-shrink: 0; transition: opacity 0.2s, border-color 0.2s;
}
.thumb-btn img { width: 100%; height: 100%; object-fit: cover; display: block; }
.thumb-btn:hover { opacity: 0.85; }
.thumb-btn.active { opacity: 1; border-color: var(--brand-red, #e11d48); }
</style>
