<script setup lang="ts">
const { data: tipos, refresh } = await useFetch("/api/tipos")

const nombre = ref("")
const valorDiario = ref<number | null>(null)

async function guardarTipo() {
  await $fetch("/api/tipos", {
    method: "POST",
    body: {
      nombre: nombre.value,
      valorDiario: Number(valorDiario.value),
    },
  })

  nombre.value = ""
  valorDiario.value = 0

  await refresh()
}
</script>

<template>
  <div>
    <h1>Tipos de Vehículos</h1>

    <form @submit.prevent="guardarTipo">
      <input v-model="nombre" placeholder="Nombre del tipo" />
      <input
  v-model="valorDiario"
  type="number"
  placeholder="Valor diario"
/>
      <button type="submit">Guardar</button>
    </form>

    <hr />

    <div v-for="tipo in tipos" :key="tipo.id">
      <h3>{{ tipo.nombre }}</h3>
      <p>Valor diario: ${{ tipo.valorDiario }}</p>
    </div>
  </div>
</template>