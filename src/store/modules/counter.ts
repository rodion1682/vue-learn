import { computed } from 'vue';
import { useStore, type Module } from 'vuex';
import type { AppState } from '../index';

export interface CounterState {
	value: number;
}

export const counter: Module<CounterState, AppState> = {
	namespaced: true,
	state: () => ({ value: 0 }),
	mutations: {
		increment(s) {
			s.value++;
		},
		decrement(s) {
			s.value--;
		},
	},
};

export const counterState = async () => {
	const store = useStore();

	if (!store.hasModule('counter')) {
		const mod = await import('./counter');
		store.registerModule('counter', mod.counter);
	}

	const count = computed(() => store.state.counter.value);
	const increment = () => store.commit('counter/increment');
	const decrement = () => store.commit('counter/decrement');
	return { count, increment, decrement };
};
