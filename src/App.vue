<template>
	<div>
		<RouterLink :to="ROUTE_PATHS.HOME">Home</RouterLink>
		<RouterLink :to="ROUTE_PATHS.POSTS">Posts</RouterLink>
	</div>
	<RouterView />
	<div>222</div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { ROUTE_PATHS } from './router/routePaths';
</script>
