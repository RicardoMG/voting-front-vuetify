<template>
    <v-container class="fill-height d-flex flex-column justify-center" max-width="1100">
        <div class="d-flex justify-center mb-4">
            <v-card class="w-100" style="max-width: 500px">
                <v-card-title class="text-h5 text-center mb-6">
                    Crear Cuenta
                </v-card-title>

                <v-card-text>
                    <v-form @submit.prevent="handleRegister" ref="form">
                        <!-- Campo Nombre -->
                        <v-text-field v-model="formData.nombre" label="Nombre" placeholder="Tu nombre completo"
                            type="text" outlined class="mb-4" :rules="rules.nombre" required />

                        <!-- Campo Alias (Username) -->
                        <v-text-field v-model="formData.alias" label="Alias (Usuario)"
                            placeholder="Tu nombre de usuario" type="text" outlined class="mb-4" :rules="rules.alias"
                            required />

                        <!-- Campo Contraseña -->
                        <v-text-field v-model="formData.password" label="Contraseña" placeholder="Tu contraseña"
                            :type="showPassword ? 'text' : 'password'" outlined class="mb-4" :rules="rules.password"
                            required :append-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                            @click:append="showPassword = !showPassword" />

                        <!-- Botón de Registro -->
                        <v-btn type="submit" color="primary" class="w-100 mb-4" :loading="loading" :disabled="loading">
                            Registrarse
                        </v-btn>

                        <!-- Enlace a Login -->
                        <div class="text-center">
                            <span class="text-caption">¿Ya tienes cuenta?</span>
                            <router-link to="/login" class="ms-2 text-decoration-none">
                                Inicia sesión aquí
                            </router-link>
                        </div>
                    </v-form>

                    <!-- Mensaje de error -->
                    <v-alert v-if="error" type="error" class="mt-4" closable @click:close="error = ''">
                        {{ error }}
                    </v-alert>

                    <!-- Mensaje de éxito -->
                    <v-alert v-if="success" type="success" class="mt-4" closable>
                        ¡Registro exitoso! Redirigiendo...
                    </v-alert>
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
import { useRouter } from 'vue-router'
import api from '@/plugins/api'

const router = useRouter()
const form = ref()
const loading = ref(false)
const error = ref('')
const success = ref(false)
const showPassword = ref(false)

const formData = ref({
    nombre: '',
    alias: '',
    password: '',
})

const rules = {
    nombre: [
        (v: string) => !!v || 'El nombre es requerido',
        (v: string) => v.length >= 3 || 'El nombre debe tener al menos 3 caracteres',
    ],
    alias: [
        (v: string) => !!v || 'El alias es requerido',
        (v: string) => v.length >= 3 || 'El alias debe tener al menos 3 caracteres',
        (v: string) => /^[a-zA-Z0-9_-]+$/.test(v) || 'El alias solo puede contener letras, números, guiones y guiones bajos',
    ],
    password: [
        (v: string) => !!v || 'La contraseña es requerida',
        (v: string) => v.length >= 6 || 'La contraseña debe tener al menos 6 caracteres',
    ],
}

const handleRegister = async () => {
    // Validar formulario
    const { valid } = await form.value.validate()
    if (!valid) return

    loading.value = true
    error.value = ''

    try {
        const response = await api.post('/register', {
            nombre: formData.value.nombre,
            alias: formData.value.alias,
            password: formData.value.password,
        })

        success.value = true

        // Guardar token si viene en la respuesta
        if (response.data.token) {
            localStorage.setItem('token', response.data.token)
        }

        // Redirigir al home después de 2 segundos
        setTimeout(() => {
            router.push('/')
        }, 2000)
    } catch (err: any) {
        error.value = err.response?.data?.message || 'Error al registrarse. Intenta de nuevo.'
    } finally {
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
