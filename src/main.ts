import { createApp } from 'vue';
import App from './App.vue';
import router from './router/AppRouter';
import { store } from './store';
import './style.css';

createApp(App).use(store).use(router).mount('#app');
