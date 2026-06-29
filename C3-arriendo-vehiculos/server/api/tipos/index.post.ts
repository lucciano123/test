import prisma from "../../utils/prisma";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  return await prisma.tipoVehiculo.create({
    data: {
      nombre: body.nombre,
      valorDiario: Number(body.valorDiario),
    },
  });
});