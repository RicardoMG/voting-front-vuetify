import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CostumesView from '@/views/CostumesView.vue'
import VoteView from '@/views/VoteView.vue'
import keycloak from '@/plugins/keycloak'
import type { App } from 'vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/costumes', name: 'costumes', component: CostumesView, meta: { requiresAuth: true } },
  { path: '/vote/:userId', name: 'vote', component: VoteView, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !keycloak.authenticated) {
    return { name: 'home' }
  }
})

export function registerRouter(app: App) {
  app.use(router)
}

export default router