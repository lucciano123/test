<script setup lang="ts">
const props = defineProps({
  usuario: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["editar", "borrar"])
</script>

<template>
  <div style="border: 1px solid #ccc; padding: 12px; margin-bottom: 10px;">
    <h3>{{ props.usuario.nombreCompleto }}</h3>

    <p>{{ props.usuario.email }}</p>

    <p>
      Perfil: {{ props.usuario.perfil.nombre }}
    </p>

    <p>
      Activo: {{ props.usuario.activo ? "Sí" : "No" }}
    </p>

    <button @click="emit('editar', props.usuario)">
      Editar
    </button>

    <button @click="emit('borrar', props.usuario)">
      Eliminar
    </button>
  </div>
</template>