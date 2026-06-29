import prisma from "../../utils/prisma";

export default defineEventHandler(async () => {
  return await prisma.vehiculo.findMany({
    include: {
      tipo: true,
    },
    orderBy: {
      patente: "asc",
    },
  });
});