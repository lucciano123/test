import prisma from "../../utils/prisma";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  return await prisma.vehiculo.create({
    data: {
      patente: body.patente,
      marca: body.marca,
      modelo: body.modelo,
      anio: Number(body.anio),
      estado: body.estado,
      fotografia: body.fotografia,
      tipoId: Number(body.tipoId),
    },
  });
});