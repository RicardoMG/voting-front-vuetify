<template>
  <v-container
    class="fill-height d-flex flex-column justify-center"
    max-width="1100"
  >
    <div>
      <v-btn to="/" color="primary" class="mb-8"> ← Volver </v-btn>

      <div class="mb-8">
        <div class="text-display-medium font-weight-bold mb-4">Contacto</div>
        <p class="text-body-large">
          Ponte en contacto con nosotros completando el siguiente formulario.
        </p>
      </div>

      <v-form @submit.prevent="handleSubmit">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.name"
              label="Nombre"
              variant="outlined"
              :rules="[rules.required]"
              class="mb-4"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.email"
              label="Email"
              type="email"
              variant="outlined"
              :rules="[rules.required, rules.email]"
              class="mb-4"
            />
          </v-col>

          <v-col cols="12">
            <v-text-field
              v-model="form.subject"
              label="Asunto"
              variant="outlined"
              :rules="[rules.required]"
              class="mb-4"
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model="form.message"
              label="Mensaje"
              variant="outlined"
              rows="6"
              :rules="[rules.required]"
              class="mb-4"
            />
          </v-col>

          <v-col cols="12">
            <v-btn
              type="submit"
              color="primary"
              size="large"
              :loading="isLoading"
            >
              Enviar Mensaje
            </v-btn>
          </v-col>
        </v-row>
      </v-form>

      <v-alert v-if="successMessage" type="success" class="mt-4" closable>
        {{ successMessage }}
      </v-alert>

      <v-alert v-if="errorMessage" type="error" class="mt-4" closable>
        {{ errorMessage }}
      </v-alert>
    </div>
  </v-container>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

const isLoading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

const form = reactive({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const rules = {
  required: (value: string) => !!value || "Este campo es requerido",
  email: (value: string) => /.+@.+\..+/.test(value) || "Email debe ser válido",
};

const handleSubmit = async () => {
  isLoading.value = true;
  errorMessage.value = "";
  successMessage.value = "";

  try {
    // Aquí iría la lógica para enviar el formulario a la API
    // const response = await fetch(import.meta.env.VITE_API_URL + '/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(form),
    // })

    // Por ahora, simulamos una respuesta exitosa
    await new Promise((resolve) => setTimeout(resolve, 1000));

    successMessage.value =
      "¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.";
    form.name = "";
    form.email = "";
    form.subject = "";
    form.message = "";
  } catch (error) {
    errorMessage.value =
      "Hubo un error al enviar el mensaje. Por favor intenta de nuevo.";
    console.error("Error:", error);
  } finally {
    isLoading.value = false;
  }
};
</script>
