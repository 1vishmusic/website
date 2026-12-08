<script setup lang="ts">
import SectionTitle from "@/components/SectionTitle.vue";

const videos = [
				{
								id: 'oaptkfD6qro',
								title: 'Society'
				},
				{
								id: 'd7V32Ut3lyQ',
								title: 'Turn You On'
				}
];
</script>
<template>
				<div id="video" class="py-5 bg-black">
								<div class="container text-center">
												<div v-reveal>
																<SectionTitle>Videoklipy</SectionTitle>
												</div>
												<div class="row justify-content-center g-4">
																<div v-for="(video, index) in videos" :key="video.id" v-reveal="{ delay: index * 100 }" class="col-lg-6">
																				<div class="ratio ratio-16x9 shadow-lg border border-secondary border-opacity-25 overflow-hidden" style="border-radius: 12px;">
																								<iframe :src="`https://www.youtube.com/embed/${video.id}`" :title="video.title" allowfullscreen loading="lazy"></iframe>
																				</div>
																				<p class="text-uppercase fw-bold small ls-2 text-secondary mt-3 mb-0">{{ video.title }}</p>
																</div>
												</div>
								</div>
				</div>
</template>
