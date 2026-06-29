import prisma from "../../../utils/prisma";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));

  const arriendo = await prisma.arriendo.update({
    where: {
      id,
    },
    data: {
      finalizado: true,
      fechaRecepcion: new Date(),
    },
  });

  await prisma.vehiculo.update({
    where: {
      id: arriendo.vehiculoId,
    },
    data: {
      estado: "disponible",
    },
  });

  return arriendo;
});