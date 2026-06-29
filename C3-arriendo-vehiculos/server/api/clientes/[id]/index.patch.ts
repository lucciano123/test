import prisma from "../../../utils/prisma";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);

  return await prisma.usuario.update({
    where: {
      id,
    },
    data: {
      nombreCompleto: body.nombreCompleto,
      email: body.email,
      perfilId: Number(body.perfilId),
      activo: body.activo,
    },
  });
});