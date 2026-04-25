import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';
import ListPage from '@/pages/ListPage.vue';
import MaterialPage from '@/pages/MaterialPage.vue';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            redirect: '/list'
        },
        {
            path: '/list',
            name: 'list',
            component: ListPage
        },
        {
            path: '/material',
            name: 'material',
            component: MaterialPage
        },
    ]
})