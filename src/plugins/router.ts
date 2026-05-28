/**
 * plugins/router.ts
 *
 * Vuetify Router plugin configuration
 */

// Types
import type { App } from 'vue'

// Composables
import { createRouter, createWebHistory } from 'vue-router'

// Layouts
import HelloWorld from '@/components/HelloWorld.vue'
import Contact from '@/pages/Contact.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HelloWorld,
  },
  {
    path: '/contacto',
    name: 'Contact',
    component: Contact,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export function registerRouter(app: App) {
  app.use(router)
}

export default router
