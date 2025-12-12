import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../Pages/HomePage.vue';
import ProductsPage from '../Pages/ProductsPage.vue';
import AboutPage from '../Pages/AboutPage.vue';
import ContactPage from '../Pages/ContactPage.vue';

const routes = [
    { path: '/', component: HomePage },
    { path: '/products', component: ProductsPage },
    { path: '/about', component: AboutPage },
    { path: '/contact', component: ContactPage },
];

export default createRouter({
    history: createWebHistory(),
    routes,
});