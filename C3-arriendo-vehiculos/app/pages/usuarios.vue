<script setup lang="ts">
const { data: usuarios, refresh } = await useFetch("/api/usuarios")

const nombreCompleto = ref("")
const email = ref("")
const password = ref("")
const perfilId = ref(1)

async function guardarUsuario() {
  await $fetch("/api/usuarios", {
    method: "POST",
    body: {
      nombreCompleto: nombreCompleto.value,
      email: email.value,
      password: password.value,
      perfilId: Number(perfilId.value),
    },
  })

  nombreCompleto.value = ""
  email.value = ""
  password.value = ""
  perfilId.value = 1

  await refresh()
}

async function eliminarUsuario(usuario: any) {
  await $fetch(`/api/usuarios/${usuario.id}`, {
    method: "DELETE",
  })

  await refresh()
}
</script>

<template>
  <div>
    <h1>Usuarios</h1>

    <form @submit.prevent="guardarUsuario">
      <input v-model="nombreCompleto" placeholder="Nombre completo" />
      <input v-model="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Contraseña" />

      <select v-model="perfilId">
        <option :value="1">Administrador</option>
        <option :value="2">Ejecutivo</option>
      </select>

      <button type="submit">Guardar</button>
    </form>

    <hr />

 <UsuarioCard
  v-for="usuario in usuarios"
  :key="usuario.id"
  :usuario="usuario"
  @borrar="eliminarUsuario"
/>
  </div>
</template>