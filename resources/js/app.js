import { createApp } from 'vue';
import router from './router';
import App from './Pages/App.vue';

createApp(App)
    .use(router)
    .mount('#app');