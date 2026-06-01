import { createApp } from 'vue'
import { registerPlugins } from '@/plugins'
import App from './App.vue'
import 'unfonts.css'
import keycloak from '@/plugins/keycloak'

keycloak
  .init({ onLoad: 'check-sso', silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html' })
  .then(() => {
    const app = createApp(App)
    registerPlugins(app)
    app.mount('#app')
  })
  .catch(() => {
    // Si Keycloak falla, monta la app igualmente para no bloquear al usuario
    const app = createApp(App)
    registerPlugins(app)
    app.mount('#app')
  })