import prisma from "../../utils/prisma";
import bcrypt from "bcrypt";

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const password = await bcrypt.hash(body.password, 10);

  return await prisma.usuario.create({
    data: {
      nombreCompleto: body.nombreCompleto,
      email: body.email,
      password,
      perfilId: body.perfilId,
      activo: true,
    },
  });
});