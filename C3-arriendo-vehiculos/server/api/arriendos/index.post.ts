import prisma from "../../utils/prisma";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const arriendo = await prisma.arriendo.create({
    data: {
      fechaInicio: new Date(body.fechaInicio),
      fechaTermino: new Date(body.fechaTermino),
      valorTotal: Number(body.valorTotal),

      usuarioId: Number(body.usuarioId),
      clienteId: Number(body.clienteId),
      vehiculoId: Number(body.vehiculoId),
    },
  });

  await prisma.vehiculo.update({
    where: {
      id: Number(body.vehiculoId),
    },
    data: {
      estado: "arrendado",
    },
  });

  return arriendo;
});