import { createRouter, createWebHistory } from 'vue-router';
import { ROUTE_PATHS } from './routePaths';

import { HomeAsyncAsync as Home } from '../Pages/Home/HomeAsync';
import { PostsPageAsync as Posts } from '../Pages/Posts/PostsAsync';

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{ path: ROUTE_PATHS.HOME, component: Home },
		{ path: ROUTE_PATHS.POSTS, component: Posts },
	],
});

export default router;
