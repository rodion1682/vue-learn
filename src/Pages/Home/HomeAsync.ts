import { defineAsyncComponent, type Component } from 'vue';
import PageLoader from '../../components/PageLoader.vue';

export const HomeAsyncAsync = defineAsyncComponent<Component>({
	loader: () =>
		new Promise((resolve) => {
			setTimeout(async () => {
				import('./Home.vue').then((m) => resolve(m.default as Component));
			}, 1500);
		}),
	loadingComponent: PageLoader,
	delay: 0,
});
