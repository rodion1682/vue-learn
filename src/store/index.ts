import { createStore } from 'vuex';
import type { CounterState } from './modules/counter';

export type AppState = {
	counter?: CounterState;
};

export const store = createStore<AppState>({});
