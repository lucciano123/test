<script setup lang="ts">
const route = useRoute()
const { user } = useUserSession()

const isActive = (to: String) => route.path === to

const navLinks = [
  { label: 'Inicio', to: '/' },
]

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST' })
  await navigateTo('/login')
}
</script>

<template>
  <div>
    <header>
      <h1>Arriendo de vehículos</h1>

    <nav>
      <NuxtLink to="/">Inicio</NuxtLink>
<NuxtLink to="/usuarios">Usuarios</NuxtLink>
<NuxtLink to="/tipos">Tipos de vehículos</NuxtLink>
<NuxtLink to="/vehiculos">Vehículos</NuxtLink>
<NuxtLink to="/clientes">Clientes</NuxtLink>
<NuxtLink to="/arriendos">Arriendos</NuxtLink>
    </nav>

      <p>{{ user?.email }}</p>

      <button @click="logout">
        Cerrar sesión
      </button>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>