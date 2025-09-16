import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Product from '../views/Product.vue';
import NotFound from '../views/NotFound.vue';

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { 
    path: '/product/:id', 
    name: 'Product', 
    component: Product, 
    props: true 
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound } // fallback 404
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
