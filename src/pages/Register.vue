<template>
    <v-container class="fill-height d-flex flex-column justify-center" max-width="1100">
        <div class="d-flex justify-center mb-4">
            <v-card class="w-100" style="max-width: 500px">
                <v-card-title class="text-h5 text-center mb-6">
                    Crear Cuenta
                </v-card-title>

                <v-card-text>
                    <!-- Mensaje de error si Keycloak no está disponible -->
                    <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = ''">
                        {{ error }}
                    </v-alert>

                    <p class="text-body-2 text-center text-medium-emphasis mb-6">
                        Serás redirigido a la página de registro segura.
                    </p>

                    <!-- Botón de Registro -->
                    <v-btn color="primary" class="w-100 mb-4" :loading="loading" :disabled="loading"
                        @click="handleRegister">
                        Crear cuenta con Keycloak
                    </v-btn>

                    <!-- Enlace a Login -->
                    <div class="text-center">
                        <span class="text-caption">¿Ya tienes cuenta?</span>
                        <router-link to="/login" class="ms-2 text-decoration-none">
                            Inicia sesión aquí
                        </router-link>
                    </div>
                </v-card-text>
            </v-card>
        </div>
        <div>
            <v-btn to="/" color="primary" class="mb-8"> ← Volver </v-btn>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import keycloak from '@/plugins/keycloak'

const loading = ref(false)
const error = ref('')

const handleRegister = () => {
    loading.value = true
    error.value = ''

    console.log('Keycloak authenticated:', keycloak.authenticated)
    console.log('Keycloak initialized:', keycloak)

    try {
        keycloak.register({
            redirectUri: 'http://robin-mac.local:3000/',
        })
    } catch (err) {
        console.error('Keycloak error:', err)
        error.value = 'No se pudo conectar con el servidor de autenticación. Intenta de nuevo.'
        loading.value = false
    }
}
</script>

<style scoped>
.w-100 {
    width: 100%;
}

.ms-2 {
    margin-left: 0.5rem;
}
</style>