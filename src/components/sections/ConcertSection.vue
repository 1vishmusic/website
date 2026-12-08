<script setup lang="ts">
import { type EventResponse } from "@/api/EventController";
import SectionTitle from "@/components/SectionTitle.vue";

defineProps<{
				events?: EventResponse[]
}>();
</script>

<template>
				<div id="koncerty" class="py-5 bg-darker">
								<div class="container">
												<div v-reveal>
																<SectionTitle>Koncerty</SectionTitle>
												</div>

												<div class="row justify-content-center">
																<div class="col-lg-10">
																				<h4 v-reveal class="text-uppercase fw-bold text-white mb-4 border-bottom border-secondary border-opacity-50 pb-2">
																								Nadcházející
																				</h4>

																				<!-- Načítací skeleton -->
																				<div v-if="events === undefined">
																								<div v-for="n in 3" :key="n" class="d-md-flex align-items-center justify-content-between bg-dark mb-3 p-4 rounded-1 border-start border-4 border-secondary">
																												<div class="skeleton-box rounded-1 mb-3 mb-md-0 me-md-5" style="width: 110px; height: 28px;"></div>
																												<div class="flex-grow-1 mb-3 mb-md-0">
																																<div class="skeleton-box rounded-1 mb-2" style="width: 55%; height: 22px;"></div>
																																<div class="skeleton-box rounded-1" style="width: 35%; height: 16px;"></div>
																												</div>
																												<div class="skeleton-box rounded-pill" style="width: 120px; height: 32px;"></div>
																								</div>
																				</div>

																				<!-- Seznam koncertů -->
																				<div v-else-if="events.length > 0">
																								<div v-for="(gig, index) in events" :key="`${gig.date}-${gig.name}`"
																													v-reveal="{ delay: index * 70 }"
																													class="event-row d-md-flex align-items-center justify-content-between bg-dark mb-3 p-4 rounded-1 shadow-sm border-start border-4 border-danger hover-lift">

																												<div class="event-date text-center text-md-start mb-3 mb-md-0 me-md-5 min-w-date">
																																<span class="d-block h4 fw-bold text-danger mb-0">{{ gig.date }}</span>
																												</div>

																												<div class="event-info flex-grow-1 text-center text-md-start mb-3 mb-md-0 border-start-md ps-md-4 border-secondary border-opacity-25">
																																<h4 class="h5 fw-bold text-uppercase text-white mb-1">{{ gig.name }}</h4>
																																<div class="text-secondary small">
																																				<i class="bi bi-geo-alt me-1 text-danger"></i>
																																				<a v-if="gig.place_webpage" :href="gig.place_webpage" target="_blank" class="text-decoration-none text-secondary hover-white">
																																								{{ gig.place }}
																																				</a>
																																				<span v-else>{{ gig.place }}</span>
																																</div>
																												</div>

																												<div class="event-action text-center min-w-action">
																																<a v-if="gig.webpage" :href="gig.webpage" target="_blank"
																																			class="btn btn-outline-light rounded-pill btn-sm px-4 text-uppercase fw-bold">
																																				<i class="bi bi-ticket-perforated me-1"></i> Událost
																																</a>
																																<span v-else class="badge bg-secondary text-dark opacity-50">Info brzy</span>
																												</div>
																								</div>
																				</div>

																				<!-- Prázdný stav -->
																				<div v-else v-reveal class="text-center text-secondary py-5 border border-secondary border-opacity-25 rounded bg-dark">
																								<i class="bi bi-calendar-x fs-1 mb-3 d-block"></i>
																								<p class="mb-0">Momentálně neplánujeme žádné nové akce.</p>
																								<small>Sledujte nás na sociálních sítích!</small>
																				</div>
																</div>
												</div>
								</div>
				</div>
</template>

<style scoped>
.hover-white:hover { color: #fff !important; }

@media (min-width: 768px) {
				.border-start-md { border-left: 1px solid rgba(255,255,255,0.2) !important; }
				.min-w-date { min-width: 120px; }
				.min-w-action { min-width: 150px; }
}
</style>
