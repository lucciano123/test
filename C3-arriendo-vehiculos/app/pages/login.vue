<script setup lang="ts">
const email = ref("");
const password = ref("");
const error = ref("");

const login = async () => {
  error.value = "";

  try {
    await $fetch("/api/auth/login", {
      method: "POST",
      body: {
        email: email.value,
        password: password.value,
      },
    });

    await navigateTo("/");
  } catch (e) {
    error.value = "Credenciales no son válidas";
  }
};

definePageMeta({
  layout: 'auth'
})
</script>

<template>
  <div>
    <h1>Iniciar sesión</h1>

    <form @submit.prevent="login">
      <div>
        <label>Email</label>
        <input v-model="email" type="email" />
      </div>

      <div>
        <label>Contraseña</label>
        <input v-model="password" type="password" />
      </div>

      <button type="submit">Ingresar</button>

      <p v-if="error">{{ error }}</p>
    </form>
  </div>
</template>