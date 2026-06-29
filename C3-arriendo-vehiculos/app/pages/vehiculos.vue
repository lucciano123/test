<script setup lang="ts">
const { data: vehiculos, refresh } = await useFetch("/api/vehiculos")
const { data: tipos } = await useFetch("/api/tipos")
const patente = ref("")
const marca = ref("")
const modelo = ref("")
const anio = ref<number | null>(null)
const estado = ref("disponible")
const fotografia = ref("")
const tipoId = ref<number | null>(null)

async function guardarVehiculo() {
  if (
    !patente.value ||
    !marca.value ||
    !modelo.value ||
    !anio.value ||
    !tipoId.value
  ) {
    alert("Debe completar todos los campos")
    return
  }

  await $fetch("/api/vehiculos", {
    method: "POST",
    body: {
      patente: patente.value,
      marca: marca.value,
      modelo: modelo.value,
      anio: Number(anio.value),
      estado: estado.value,
      fotografia: fotografia.value,
      tipoId: Number(tipoId.value),
    },
  })

  patente.value = ""
  marca.value = ""
  modelo.value = ""
  anio.value = null
  estado.value = "disponible"
  fotografia.value = ""
  tipoId.value = null

  await refresh()
}

async function eliminarVehiculo(vehiculo: any) {
  await $fetch(`/api/vehiculos/${vehiculo.id}`, {
    method: "DELETE",
  })

  await refresh()
}
</script>

<template>
  <div>
    <h1>Vehículos</h1>

    <form @submit.prevent="guardarVehiculo">
  <input v-model="patente" placeholder="Patente" />
  <input v-model="marca" placeholder="Marca" />
  <input v-model="modelo" placeholder="Modelo" />
  <input v-model="anio" type="number" placeholder="Año" />

  <select v-model="estado">
    <option value="disponible">Disponible</option>
    <option value="arrendado">Arrendado</option>
    <option value="en mantenimiento">En mantenimiento</option>
    <option value="de baja">De baja</option>
  </select>

  <input v-model="fotografia" placeholder="URL fotografía por ahora" />

  <select v-model="tipoId">
    <option disabled :value="null">Seleccione tipo</option>
    <option v-for="tipo in tipos" :key="tipo.id" :value="tipo.id">
      {{ tipo.nombre }}
    </option>
  </select>

  <button type="submit">Guardar</button>
</form>

<hr />

<VehiculoCard
  v-for="vehiculo in vehiculos"
  :key="vehiculo.id"
  :vehiculo="vehiculo"
  @borrar="eliminarVehiculo"
/>
  </div>
</template>