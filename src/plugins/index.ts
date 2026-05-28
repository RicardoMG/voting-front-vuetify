/**
 * plugins/index.ts
 *
 * Automatically included in `./src/main.ts`
 */

// Types
import type { App } from 'vue'

// Plugins
import vuetify from './vuetify'
import { registerRouter } from './router'

export function registerPlugins (app: App) {
  registerRouter(app)
  app.use(vuetify)
}
