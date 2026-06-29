<script setup lang="ts">
const props = defineProps({
  vehiculo: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(["borrar"])
</script>

<template>
  <div style="border: 1px solid #ccc; padding: 12px; margin-bottom: 10px;">
    <h3>{{ props.vehiculo.patente }}</h3>

    <p>
      {{ props.vehiculo.marca }}
      {{ props.vehiculo.modelo }}
    </p>

    <p>Año: {{ props.vehiculo.anio }}</p>

    <p>Estado: {{ props.vehiculo.estado }}</p>

    <p>Tipo: {{ props.vehiculo.tipo.nombre }}</p>

    <button @click="emit('borrar', props.vehiculo)">
      Eliminar
    </button>
  </div>
</template>