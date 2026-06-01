import { defineStore } from 'pinia'
import keycloak from '@/plugins/keycloak'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    username: '' as string,
  }),

  actions: {
    sync() {
      this.isAuthenticated = !!keycloak.authenticated
      this.username = keycloak.tokenParsed?.preferred_username || ''
    },
    login() {
      keycloak.login({ redirectUri: window.location.origin + '/costumes' })
    },
    register() {
      keycloak.register({ redirectUri: window.location.origin + '/costumes' })
    },
    logout() {
      keycloak.logout({ redirectUri: window.location.origin + '/' })
    },
  },
})