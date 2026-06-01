<template>
    <v-container max-width="600" class="py-8">
        <!-- Header -->
        <div class="text-center mb-10">
            <div class="vote-emoji mb-4">🎭</div>
            <h1 class="text-h3 font-weight-bold">{{ costume?.alias }}</h1>
            <p class="text-body-1 text-medium-emphasis mt-2">@{{ costume?.username }}</p>
        </div>

        <!-- Form -->
        <v-card rounded="xl" elevation="3" class="pa-6 mb-6">
            <v-card-title class="text-h6 font-weight-bold mb-6 pa-0">
                Tu valoración
            </v-card-title>

            <v-form ref="form" @submit.prevent="submitVote">
                <!-- Originalidad -->
                <div class="mb-6">
                    <div class="d-flex justify-space-between align-center mb-2">
                        <label class="field-label">Originalidad</label>
                        <span class="score-display">{{ voteData.originalidad || '—' }}</span>
                    </div>
                    <v-text-field v-model.number="voteData.originalidad" type="number" min="1" max="10" step="0.1"
                        placeholder="1.0 — 10.0" variant="outlined" rounded="lg" hide-details="auto" :rules="scoreRules"
                        density="comfortable" />
                </div>

                <!-- Dificultad -->
                <div class="mb-6">
                    <div class="d-flex justify-space-between align-center mb-2">
                        <label class="field-label">Dificultad</label>
                        <span class="score-display">{{ voteData.dificultad || '—' }}</span>
                    </div>
                    <v-text-field v-model.number="voteData.dificultad" type="number" min="1" max="10" step="0.1"
                        placeholder="1.0 — 10.0" variant="outlined" rounded="lg" hide-details="auto" :rules="scoreRules"
                        density="comfortable" />
                </div>

                <!-- Valoración personal -->
                <div class="mb-8">
                    <div class="d-flex justify-space-between align-center mb-2">
                        <label class="field-label">Valoración personal</label>
                        <span class="score-display">{{ voteData.valoracionPersonal || '—' }}</span>
                    </div>
                    <v-text-field v-model.number="voteData.valoracionPersonal" type="number" min="1" max="10" step="0.1"
                        placeholder="1.0 — 10.0" variant="outlined" rounded="lg" hide-details="auto" :rules="scoreRules"
                        density="comfortable" />
                </div>

                <!-- Submit -->
                <v-btn type="submit" color="primary" size="x-large" class="w-100" rounded="lg" :loading="loading"
                    :disabled="loading">
                    <v-icon start>mdi-send</v-icon>
                    Enviar voto
                </v-btn>
            </v-form>
        </v-card>

        <!-- Error -->
        <v-alert v-if="error" type="error" class="mb-4" closable @click:close="error = ''">
            {{ error }}
        </v-alert>

        <!-- Success -->
        <v-alert v-if="success" type="success" class="mb-4">
            ¡Voto enviado correctamente!
        </v-alert>

        <!-- Back button -->
        <v-btn variant="outlined" size="large" class="w-100" rounded="lg" @click="goBack">
            <v-icon start>mdi-arrow-left</v-icon>
            Volver
        </v-btn>
    </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import api from '@/plugins/api'

interface Costume {
    alias: string
    username: string
    voted: boolean
    userId: string
}

const router = useRouter()
const route = useRoute()
const form = ref()
const loading = ref(false)
const error = ref('')
const success = ref(false)

const costume = ref<Costume | null>(null)

const voteData = ref({
    originalidad: null as number | null,
    dificultad: null as number | null,
    valoracionPersonal: null as number | null,
})

const scoreRules = [
    (v: number) => !!v || 'Campo requerido',
    (v: number) => (v >= 1 && v <= 10) || 'El valor debe estar entre 1 y 10',
    (v: number) => {
        const decimals = (v?.toString().split('.')[1] || '').length
        return decimals <= 1 || 'Máximo un decimal'
    },
]

const submitVote = async () => {
    const { valid } = await form.value.validate()
    if (!valid) return

    loading.value = true
    error.value = ''
    success.value = false

    try {
        await api.post('/vote', {
            userId: costume.value?.userId,
            originalidad: voteData.value.originalidad,
            dificultad: voteData.value.dificultad,
            valoracionPersonal: voteData.value.valoracionPersonal,
        })

        success.value = true
        setTimeout(() => goBack(), 1500)
    } catch (err: any) {
        error.value = err.response?.data?.message || 'Error al enviar el voto. Intenta de nuevo.'
    } finally {
        loading.value = false
    }
}

const goBack = () => {
    router.push({ name: 'costumes' })
}

onMounted(() => {
    // Recupera el disfraz del state de navegación
    const state = history.state as { costume?: Costume }
    if (state?.costume) {
        costume.value = state.costume
    } else {
        // Si no hay state (recarga de página), vuelve a la lista
        router.push({ name: 'costumes' })
    }
})
</script>

<style scoped>
.vote-emoji {
    font-size: 64px;
    line-height: 1;
}

.field-label {
    font-weight: 600;
    font-size: 0.95rem;
}

.score-display {
    font-size: 1.5rem;
    font-weight: 700;
    color: rgb(var(--v-theme-primary));
    min-width: 40px;
    text-align: right;
}

.w-100 {
    width: 100%;
}
</style>