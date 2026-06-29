<script setup lang="ts">
const { data: arriendos, refresh } = await useFetch("/api/arriendos")

const { data: usuarios } = await useFetch("/api/usuarios")
const { data: clientes } = await useFetch("/api/clientes")
const { data: vehiculos } = await useFetch("/api/vehiculos")

const fechaInicio = ref("")
const fechaTermino = ref("")
const valorTotal = ref<number | null>(null)

const usuarioId = ref<number | null>(null)
const clienteId = ref<number | null>(null)
const vehiculoId = ref<number | null>(null)

async function guardarArriendo() {
  if (
    !fechaInicio.value ||
    !fechaTermino.value ||
    !usuarioId.value ||
    !clienteId.value ||
    !vehiculoId.value ||
    !valorTotal.value
  ) {
    alert("Debe completar todos los campos")
    return
  }

  await $fetch("/api/arriendos", {
    method: "POST",
    body: {
      fechaInicio: fechaInicio.value,
      fechaTermino: fechaTermino.value,
      valorTotal: Number(valorTotal.value),
      usuarioId: Number(usuarioId.value),
      clienteId: Number(clienteId.value),
      vehiculoId: Number(vehiculoId.value),
    },
  })

  fechaInicio.value = ""
  fechaTermino.value = ""
  valorTotal.value = null
  usuarioId.value = null
  clienteId.value = null
  vehiculoId.value = null

  await refresh()
}

async function finalizarArriendo(arriendo: any) {
  await $fetch(`/api/arriendos/${arriendo.id}/finalizar`, {
    method: "PATCH",
  })

  await refresh()
}
</script>

<template>
  <div>
    <h1>Arriendos</h1>

    <form @submit.prevent="guardarArriendo">

      <div>
        <label>Usuario</label>

        <select v-model="usuarioId">
          <option disabled :value="null">
            Seleccione un usuario
          </option>

          <option
            v-for="usuario in usuarios"
            :key="usuario.id"
            :value="usuario.id"
          >
            {{ usuario.nombreCompleto }}
          </option>
        </select>
      </div>

      <div>
        <label>Cliente</label>

        <select v-model="clienteId">
          <option disabled :value="null">
            Seleccione un cliente
          </option>

          <option
            v-for="cliente in clientes"
            :key="cliente.id"
            :value="cliente.id"
          >
            {{ cliente.nombreCompleto }}
          </option>
        </select>
      </div>

      <div>
        <label>Vehículo</label>

        <select v-model="vehiculoId">
          <option disabled :value="null">
            Seleccione un vehículo
          </option>

          <option
            v-for="vehiculo in vehiculos?.filter(v => v.estado === 'disponible')"
            :key="vehiculo.id"
            :value="vehiculo.id"
          >
            {{ vehiculo.patente }} - {{ vehiculo.marca }} {{ vehiculo.modelo }}
          </option>
        </select>
      </div>

      <div>
        <label>Fecha inicio</label>
        <input v-model="fechaInicio" type="date" />
      </div>

      <div>
        <label>Fecha término</label>
        <input v-model="fechaTermino" type="date" />
      </div>

      <div>
        <label>Valor total</label>
        <input
          v-model="valorTotal"
          type="number"
          placeholder="Valor total"
        />
      </div>

      <button type="submit">
        Guardar arriendo
      </button>

    </form>

    <hr />

    <div
      v-for="arriendo in arriendos"
      :key="arriendo.id"
      style="border:1px solid #ccc; padding:10px; margin-top:10px;"
    >
      <h3>{{ arriendo.cliente.nombreCompleto }}</h3>

      <p>
        Vehículo:
        {{ arriendo.vehiculo.patente }} -
        {{ arriendo.vehiculo.marca }}
        {{ arriendo.vehiculo.modelo }}
      </p>

      <p>
        Usuario:
        {{ arriendo.usuario.nombreCompleto }}
      </p>

      <p>
        Inicio:
        {{ arriendo.fechaInicio }}
      </p>

      <p>
        Término:
        {{ arriendo.fechaTermino }}
      </p>

      <p>
        Total:
        ${{ arriendo.valorTotal }}
      </p>

      <p>
  Estado:
  {{ arriendo.finalizado ? "Finalizado" : "Activo" }}
</p>

<button
  v-if="!arriendo.finalizado"
  @click="finalizarArriendo(arriendo)"
>
  Finalizar arriendo
</button>

    </div>

  </div>
</template>