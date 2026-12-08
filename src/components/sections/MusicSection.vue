<script setup lang="ts">
import SectionTitle from "@/components/SectionTitle.vue";
</script>
<template>
				<div id="hudba" class="py-5 bg-black">
								<div class="container text-center">
												<div v-reveal>
																<SectionTitle>Hudba</SectionTitle>
												</div>

												<div class="row justify-content-center" v-reveal="{ delay: 100 }">
																<iframe style="border-radius:12px"
																								src="https://open.spotify.com/embed/artist/1jUYsvetpW9TQWZ51bj3fu?utm_source=generator&theme=0"
																								width="100%" height="500" frameBorder="0" allowfullscreen
																								allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
																								loading="lazy"></iframe>
												</div>
								</div>
				</div>
</template>
