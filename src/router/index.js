import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/list/:listId',
        name: 'list',
        component: HomeView
    },
    {
        path: '/itinerary',
        name: 'itinerary',
        component: () => import('../views/ItineraryView.vue')
    },
    {
        path: '/split',
        name: 'split',
        component: () => import('../views/SplitView.vue')
    },
    {
        path: '/budget',
        name: 'budget',
        component: () => import('../views/BudgetView.vue')
    },
    {
        path: '/hotel',
        name: 'hotel',
        component: () => import('../views/HotelView.vue')
    },
    {
        path: '/map',
        name: 'map',
        component: () => import('../views/MapView.vue')
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router
