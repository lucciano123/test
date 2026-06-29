import prisma from "../../utils/prisma";

export default defineEventHandler(async () => {
  return await prisma.arriendo.findMany({
    include: {
      usuario: true,
      cliente: true,
      vehiculo: {
        include: {
          tipo: true,
        },
      },
    },
    orderBy: {
      fechaInicio: "desc",
    },
  });
});