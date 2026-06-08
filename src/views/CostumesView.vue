<template>
    <v-container max-width="700" class="py-8">
        <!-- Header -->
        <div class="d-flex align-center justify-space-between mb-8">
            <div>
                <h1 class="text-h4 font-weight-bold">Disfraces</h1>
                <p class="text-body-2 text-medium-emphasis mt-1">
                    {{ costumes.length }} participantes
                </p>
            </div>

            <!-- Contenedor de acciones para alinear los botones -->
            <div class="d-flex align-center" style="gap: 12px">
                <!-- Botón de Administrador Añadido -->
                <v-btn v-if="isAdmin" variant="outlined" color="primary" @click="router.push({ name: 'results' })">
                    <v-icon start>mdi-chart-bar</v-icon>
                    Resultados
                </v-btn>

                <v-btn variant="text" color="error" @click="auth.logout()">
                    <v-icon start>mdi-logout</v-icon>
                    Salir
                </v-btn>
            </div>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="d-flex justify-center py-12">
            <v-progress-circular indeterminate color="primary" size="48" />
        </div>

        <!-- Error -->
        <v-alert v-else-if="error" type="error" class="mb-4">
            {{ error }}
            <template #append>
                <v-btn variant="text" @click="fetchCostumes">Reintentar</v-btn>
            </template>
        </v-alert>

        <!-- Costume cards -->
        <div v-else class="d-flex flex-column" style="gap: 16px">
            <v-card v-for="costume in costumes" :key="costume.userId"
                :class="['costume-card', { 'voted': costume.voted }]" rounded="xl" elevation="2"
                @click="goToVote(costume)" style="cursor: pointer">
                <v-card-text class="d-flex align-center justify-space-between pa-6">
                    <div>
                        <div class="costume-alias">{{ costume.alias }}</div>
                        <div class="costume-username mt-1">@{{ costume.username }}</div>
                    </div>
                    <div class="d-flex align-center" style="gap: 12px">
                        <v-chip v-if="costume.voted" color="white" variant="tonal" size="small"
                            prepend-icon="mdi-check-circle">
                            Votado
                        </v-chip>
                        <v-icon :color="costume.voted ? 'white' : 'grey-lighten-1'">
                            mdi-chevron-right
                        </v-icon>
                    </div>
                </v-card-text>
            </v-card>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/plugins/api'
import { useAuthStore } from '@/stores/auth'
import { useCostumeStore } from '@/stores/costume'
import keycloak from '@/plugins/keycloak'

// Propiedad computada para verificar si es administrador
const isAdmin = computed(() => {
    const roles = keycloak.tokenParsed?.realm_access?.roles as string[] || []
    return roles.includes('ADMIN')
})

interface Costume {
    alias: string
    username: string
    voted: boolean
    userId: string
}

const router = useRouter()
const auth = useAuthStore()
const costumes = ref<Costume[]>([])
const loading = ref(true)
const error = ref('')

const fetchCostumes = async () => {
    loading.value = true
    error.value = ''
    try {
        const response = await api.get('/costumes')
        costumes.value = response.data
    } catch (err: any) {
        error.value = 'Error al cargar los disfraces. Intenta de nuevo.'
    } finally {
        loading.value = false
    }
}

const costumeStore = useCostumeStore()

const goToVote = (costume: Costume) => {
    costumeStore.select(costume)
    router.push({ name: 'vote', params: { userId: costume.userId } })
}

onMounted(fetchCostumes)
</script>

<style scoped>
.costume-card {
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    background: rgb(var(--v-theme-surface));
}

.costume-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12) !important;
}

.costume-card.voted {
    background: linear-gradient(135deg, #2e7d32, #43a047) !important;
    color: white;
}

.costume-alias {
    font-size: 1.4rem;
    font-weight: 700;
    line-height: 1.2;
}

.costume-username {
    font-size: 0.85rem;
    opacity: 0.7;
}

.voted .costume-alias,
.voted .costume-username {
    color: white;
}
</style>