import bcrypt from "bcrypt";

export default defineEventHandler(async (event) => {
  const { email, password } = await readBody(event);

  if (!email || !password) {
    throw createError({ statusCode: 401, message: "Credenciales no son válidas" });
  }

  const usuario = await prisma.usuario.findUnique({
    where: { email },
    include: { perfil: true },
  });

  if (!usuario) {
    throw createError({ statusCode: 401, message: "Credenciales no son válidas" });
  }

  const passwordValido = await bcrypt.compare(password, usuario.password);

  if (!passwordValido) {
    throw createError({ statusCode: 401, message: "Credenciales no son válidas" });
  }

  if (!usuario.activo) {
    throw createError({ statusCode: 401, message: "Acceso al sistema suspendido" });
  }

  await setUserSession(event, {
    user: {
      email: usuario.email,
      nombreCompleto: usuario.nombreCompleto,
      activo: usuario.activo,
      rol: usuario.perfil.nombre,
    },
  });

  return { ok: true };
});