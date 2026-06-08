<template>
    <v-container max-width="800" class="py-8">

        <!-- Header -->
        <div class="d-flex align-center justify-space-between mb-8">
            <div>
                <h1 class="text-h4 font-weight-bold">Resultados</h1>
                <p class="text-body-2 text-medium-emphasis mt-1">
                    Panel de administración
                </p>
            </div>
            <div class="d-flex" style="gap: 8px">
                <v-btn variant="outlined" color="primary" @click="router.push({ name: 'costumes' })">
                    <v-icon start>mdi-arrow-left</v-icon>
                    Volver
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
                <v-btn variant="text" @click="fetchResults">Reintentar</v-btn>
            </template>
        </v-alert>

        <div v-else>

            <!-- Participación -->
            <v-card rounded="xl" elevation="2" class="mb-6 pa-6">
                <div class="d-flex align-center justify-space-between mb-4">
                    <h2 class="text-h6 font-weight-bold">Participación</h2>
                    <v-chip color="primary" variant="tonal">
                        {{ voters.length }} / {{ costumes.length }} han votado
                    </v-chip>
                </div>

                <v-progress-linear :model-value="participationPercent" color="primary" bg-color="grey-lighten-3" rounded
                    height="8" class="mb-6" />

                <v-row>
                    <!-- Han votado -->
                    <v-col cols="12" md="6">
                        <div class="section-label mb-3">
                            <v-icon color="success" size="18" class="me-1">mdi-check-circle</v-icon>
                            Han votado ({{ voters.length }})
                        </div>
                        <div class="d-flex flex-column" style="gap: 8px">
                            <div v-for="user in voters" :key="user.userId" class="participant-chip voted">
                                <v-icon size="16" class="me-2">mdi-account-check</v-icon>
                                <span class="font-weight-medium">{{ user.alias }}</span>
                                <span class="ms-2 text-caption opacity-60">@{{ user.username }}</span>
                            </div>
                            <div v-if="voters.length === 0" class="text-caption text-medium-emphasis">
                                Nadie ha votado aún
                            </div>
                        </div>
                    </v-col>

                    <!-- Faltan por votar -->
                    <v-col cols="12" md="6">
                        <div class="section-label mb-3">
                            <v-icon color="warning" size="18" class="me-1">mdi-clock-outline</v-icon>
                            Faltan por votar ({{ pending.length }})
                        </div>
                        <div class="d-flex flex-column" style="gap: 8px">
                            <div v-for="user in pending" :key="user.userId" class="participant-chip pending">
                                <v-icon size="16" class="me-2">mdi-account-clock</v-icon>
                                <span class="font-weight-medium">{{ user.alias }}</span>
                                <span class="ms-2 text-caption opacity-60">@{{ user.username }}</span>
                            </div>
                            <div v-if="pending.length === 0" class="text-caption text-medium-emphasis">
                                Todos han votado 🎉
                            </div>
                        </div>
                    </v-col>
                </v-row>
            </v-card>

            <!-- Ranking por disfraz -->
            <h2 class="text-h6 font-weight-bold mb-4">Ranking de disfraces</h2>
            <div class="d-flex flex-column" style="gap: 16px">
                <v-card v-for="(result, index) in sortedResults" :key="result.userId" rounded="xl" elevation="2"
                    class="result-card">
                    <v-card-text class="pa-6">
                        <!-- Nombre y posición -->
                        <div class="d-flex align-center justify-space-between mb-4">
                            <div class="d-flex align-center" style="gap: 12px">
                                <div :class="['rank-badge', `rank-${index + 1}`]">
                                    {{ index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}` }}
                                </div>
                                <div>
                                    <div class="result-alias">{{ result.alias }}</div>
                                    <div class="result-username">@{{ result.username }}</div>
                                </div>
                            </div>
                            <div class="total-score">
                                {{ result.totalScore.toFixed(1) }}
                                <span class="total-label">media</span>
                            </div>
                        </div>

                        <!-- Categorías -->
                        <v-row dense>
                            <v-col cols="4">
                                <div class="category-label">Originalidad</div>
                                <v-progress-linear :model-value="(result.originalidad / 10) * 100" color="purple"
                                    bg-color="purple-lighten-4" rounded height="6" class="mb-1" />
                                <div class="category-score">{{ result.originalidad.toFixed(1) }}</div>
                            </v-col>
                            <v-col cols="4">
                                <div class="category-label">Dificultad</div>
                                <v-progress-linear :model-value="(result.dificultad / 10) * 100" color="orange"
                                    bg-color="orange-lighten-4" rounded height="6" class="mb-1" />
                                <div class="category-score">{{ result.dificultad.toFixed(1) }}</div>
                            </v-col>
                            <v-col cols="4">
                                <div class="category-label">Val. Personal</div>
                                <v-progress-linear :model-value="(result.valoracionPersonal / 10) * 100" color="teal"
                                    bg-color="teal-lighten-4" rounded height="6" class="mb-1" />
                                <div class="category-score">{{ result.valoracionPersonal.toFixed(1) }}</div>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/plugins/api'
import { useAuthStore } from '@/stores/auth'

interface Costume {
    userId: string
    alias: string
    username: string
    voted: boolean
}

interface Result {
    userId: string
    alias: string
    username: string
    originalidad: number
    dificultad: number
    valoracionPersonal: number
    totalScore: number
}

const router = useRouter()
const auth = useAuthStore()
const loading = ref(true)
const error = ref('')
const costumes = ref<Costume[]>([])
const results = ref<Result[]>([])

// Computadas para la sección de participación
const voters = computed(() => costumes.value.filter(c => c.voted))
const pending = computed(() => costumes.value.filter(c => !c.voted))

const participationPercent = computed(() => {
    if (costumes.value.length === 0) return 0
    return (voters.value.length / costumes.value.length) * 100
})

// Computada para ordenar el ranking por la puntuación más alta
const sortedResults = computed(() => {
    return [...results.value].sort((a, b) => b.totalScore - a.totalScore)
})

// Función para llamar al backend de Java
const fetchResults = async () => {
    loading.value = true
    error.value = ''
    try {
        const response = await api.get('/results')
        // Asignamos las propiedades del DTO de Java
        costumes.value = response.data.costumes || []
        results.value = response.data.results || []
    } catch (err: any) {
        console.error("Error capturado en la petición:", err)
        error.value = 'Error al cargar los resultados. Intenta de nuevo.'
    } finally {
        loading.value = false
    }
}

onMounted(fetchResults)
</script>


<style scoped>
.section-label {
    font-size: 0.9rem;
    font-weight: 600;
    display: flex;
    align-items: center;
}

.participant-chip {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    border-radius: 10px;
    font-size: 0.9rem;
}

.participant-chip.voted {
    background: rgba(46, 125, 50, 0.1);
    color: #2e7d32;
}

.participant-chip.pending {
    background: rgba(245, 124, 0, 0.1);
    color: #e65100;
}

.result-card {
    transition: transform 0.15s ease;
}

.result-card:hover {
    transform: translateY(-2px);
}

.rank-badge {
    font-size: 1.6rem;
    min-width: 40px;
    text-align: center;
}

.result-alias {
    font-size: 1.2rem;
    font-weight: 700;
}

.result-username {
    font-size: 0.82rem;
    opacity: 0.6;
}

.total-score {
    font-size: 2rem;
    font-weight: 800;
    color: rgb(var(--v-theme-primary));
    text-align: right;
    line-height: 1;
}

.total-label {
    display: block;
    font-size: 0.7rem;
    font-weight: 400;
    opacity: 0.6;
}

.category-label {
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.7;
    margin-bottom: 4px;
}

.category-score {
    font-size: 0.85rem;
    font-weight: 700;
}
</style>