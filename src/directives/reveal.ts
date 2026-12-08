import type { Directive } from 'vue';

interface RevealBindingValue {
				delay?: number;
}

const observerMap = new WeakMap<HTMLElement, IntersectionObserver>();

export const vReveal: Directive<HTMLElement, RevealBindingValue | undefined> = {
				mounted(el, binding) {
								const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
								if (prefersReducedMotion) {
												return;
								}

								const delay = binding.value?.delay ?? 0;
								el.classList.add('reveal-element');
								if (delay > 0) {
												el.style.transitionDelay = `${delay}ms`;
								}

								const observer = new IntersectionObserver(
												(entries) => {
																for (const entry of entries) {
																				if (entry.isIntersecting) {
																								el.classList.add('reveal-visible');
																								observer.unobserve(el);
																								observerMap.delete(el);
																				}
																}
												},
												{
																threshold: 0.1,
																rootMargin: '0px 0px -30px 0px'
												}
								);

								observer.observe(el);
								observerMap.set(el, observer);
				},
				unmounted(el) {
								const observer = observerMap.get(el);
								if (observer) {
												observer.disconnect();
												observerMap.delete(el);
								}
				}
};
