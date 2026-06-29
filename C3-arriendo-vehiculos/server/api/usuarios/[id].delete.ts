import prisma from "../../utils/prisma";

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"));

  return await prisma.usuario.delete({
    where: {
      id,
    },
  });
});