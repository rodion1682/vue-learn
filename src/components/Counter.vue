<template>
	<div v-if="ready" class="Counter">
		<button @click="increment">+</button>
		<div class="Counter__value">{{ count }}</div>
		<button @click="decrement">-</button>
	</div>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import { onMounted, ref } from 'vue';
import { counterState } from '../store/modules/counter';

const ready = ref(false);
let count!: Ref<number>;
let increment!: () => void;
let decrement!: () => void;

onMounted(async () => {
	const state = await counterState();
	count = state.count;

	increment = state.increment;
	decrement = state.decrement;
	ready.value = true;
});
</script>

<style lang="scss" scoped>
.Counter {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 10px;
}
</style>
