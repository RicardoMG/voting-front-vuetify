// src/plugins/keycloak.ts
import Keycloak from 'keycloak-js'

const keycloak = new Keycloak({
  url: 'http://robin-mac.local:30180',
  realm: 'poll-app',
  clientId: 'poll-frontend',
})

export default keycloak