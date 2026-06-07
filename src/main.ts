import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { registerPlugins } from './plugins'
import keycloak from './plugins/keycloak'
import router from './plugins/router'
import { useAuthStore } from './stores/auth'

const mountApp = (authenticated: boolean) => {
  const app = createApp(App)
  const pinia = createPinia()

  app.use(pinia)
  registerPlugins(app)  // ← registra vuetify + router

  const auth = useAuthStore(pinia)
  auth.sync()

  app.mount('#app')

  console.log('authenticated:', authenticated)
  console.log('token:', keycloak.token)

  if (authenticated) {
    router.replace({ name: 'costumes' })
  }
}

// @ts-ignore
window.keycloak = keycloak  // ← añade esto aquí

keycloak
  .init({
    onLoad: 'check-sso',
    checkLoginIframe: false,
    pkceMethod: 'S256',
    enableLogging: true,
    scope: 'openid profile email',
  })
  .then((authenticated) => {
    console.log('authenticated:', authenticated)
    mountApp(authenticated)
  })
  .catch((err) => {
    console.log('error:', err)
    mountApp(false)
  })