<script setup lang="ts">
const { data: clientes, refresh } = await useFetch("/api/clientes")

const nombreCompleto = ref("")
const rut = ref("")
const email = ref("")
const telefono = ref("")

async function guardarCliente() {
  if (
    !nombreCompleto.value ||
    !rut.value ||
    !email.value ||
    !telefono.value
  ) {
    alert("Debe completar todos los campos")
    return
  }

  await $fetch("/api/clientes", {
    method: "POST",
    body: {
      nombreCompleto: nombreCompleto.value,
      rut: rut.value,
      email: email.value,
      telefono: telefono.value,
    },
  })

  nombreCompleto.value = ""
  rut.value = ""
  email.value = ""
  telefono.value = ""

  await refresh()
}

async function eliminarCliente(cliente: any) {
  await $fetch(`/api/clientes/${cliente.id}`, {
    method: "DELETE",
  })

  await refresh()
}
</script>

<template>
  <div>
    <h1>Clientes</h1>

    <form @submit.prevent="guardarCliente">
      <input v-model="nombreCompleto" placeholder="Nombre completo" />
      <input v-model="rut" placeholder="RUT" />
      <input v-model="email" placeholder="Email" />
      <input v-model="telefono" placeholder="Teléfono" />

      <button type="submit">
        Guardar
      </button>
    </form>

    <hr />

    <ClienteCard
  v-for="cliente in clientes"
  :key="cliente.id"
  :cliente="cliente"
  @borrar="eliminarCliente"
/>
  </div>
</template>