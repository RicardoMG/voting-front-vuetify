import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CostumesView from '@/views/CostumesView.vue'
import VoteView from '@/views/VoteView.vue'
import ResultsView from '@/views/ResultsView.vue'
import keycloak from '@/plugins/keycloak'
import type { App } from 'vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/costumes', name: 'costumes', component: CostumesView, meta: { requiresAuth: true } },
  { path: '/vote/:userId', name: 'vote', component: VoteView, meta: { requiresAuth: true } },
  { path: '/results', name: 'results', component: ResultsView, meta: { requiresAuth: true, requiresAdmin: true },
},
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !keycloak.authenticated) {
    return { name: 'home' }
  }
  if (to.meta.requiresAdmin) {
    const roles = keycloak.tokenParsed?.realm_access?.roles as string[] || []
    if (!roles.includes('ADMIN')) {
      return { name: 'costumes' }
    }
  }
})

export function registerRouter(app: App) {
  app.use(router)
}

export default router