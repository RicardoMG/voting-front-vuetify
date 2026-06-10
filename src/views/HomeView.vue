<template>
    <v-container class="fill-height d-flex flex-column align-center justify-center" fluid>
        <div class="text-center mb-12">
            <div class="home-logo mb-6">🎭</div>
            <h1 class="home-title mb-2">Voting App</h1>
            <p class="home-subtitle">Vota los mejores disfraces</p>
        </div>

        <div class="d-flex flex-column gap-4" style="width: 100%; max-width: 320px">
            <v-btn color="primary" size="x-large" class="home-btn" rounded="lg" @click="auth.login()">
                <v-icon start>mdi-login</v-icon>
                Iniciar sesión
            </v-btn>

            <v-btn variant="outlined" color="primary" size="x-large" class="home-btn" rounded="lg"
                @click="auth.register()">
                <v-icon start>mdi-account-plus</v-icon>
                Crear cuenta
            </v-btn>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<style scoped>
.home-logo {
    font-size: 80px;
    line-height: 1;
}

.home-title {
    font-size: 3rem;
    font-weight: 800;
    letter-spacing: -1px;
}

.home-subtitle {
    font-size: 1.1rem;
    opacity: 0.6;
}

.home-btn {
    font-weight: 600;
    letter-spacing: 0.5px;
}
</style>