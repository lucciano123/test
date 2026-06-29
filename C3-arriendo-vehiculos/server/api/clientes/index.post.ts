import prisma from "../../utils/prisma";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  return await prisma.cliente.create({
    data: {
      nombreCompleto: body.nombreCompleto,
      rut: body.rut,
      email: body.email,
      telefono: body.telefono,
    },
  });
});