import prisma from "../../utils/prisma";

export default defineEventHandler(async () => {
  return await prisma.cliente.findMany({
    orderBy: {
      nombreCompleto: "asc",
    },
  });
});