import Keycloak from 'keycloak-js'

const keycloak = new Keycloak({
  url: 'http://robin-mac.local:30180',
  realm: 'voting-app',
  clientId: 'voting-frontend',
})

export default keycloak