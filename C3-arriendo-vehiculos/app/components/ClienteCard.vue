<script setup lang="ts">
const props = defineProps({
  cliente: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(["borrar"])
</script>

<template>
  <div style="border: 1px solid #ccc; padding: 12px; margin-bottom: 10px;">
    <h3>{{ props.cliente.nombreCompleto }}</h3>
    <p>RUT: {{ props.cliente.rut }}</p>
    <p>Email: {{ props.cliente.email }}</p>
    <p>Teléfono: {{ props.cliente.telefono }}</p>

    <button @click="emit('borrar', props.cliente)">
      Eliminar
    </button>
  </div>
</template>