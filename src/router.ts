import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';
import ListPage from '@/pages/ListPage.vue';
import MaterialPage from '@/pages/MaterialPage.vue';
import { EROUTES } from './types';
import AddMaterialPage from './pages/AddMaterialPage.vue';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: EROUTES.INIT,
            redirect: EROUTES.LIST
        },
        {
            path: EROUTES.LIST,
            name: EROUTES.LIST,
            component: ListPage
        },
        {
            path: EROUTES.MATERIAL,
            name: EROUTES.MATERIAL,
            component: MaterialPage
        },
        {
            path: EROUTES.ADDMATERIAL,
            name: EROUTES.ADDMATERIAL,
            component: AddMaterialPage
        },
    ]
})