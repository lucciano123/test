<script setup lang="ts">
const logout = async () => {
  await $fetch("/api/auth/logout", {
    method: "POST",
  });

  await navigateTo("/login");
};
</script>

<template>
  <div>
    <h2>Inicio</h2>
    <p>Bienvenido al sistema de arriendo de vehículos.</p>
  </div>
</template>