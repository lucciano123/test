export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession();

  const rutasPublicas = ["/login"];

  console.log("Ruta:", to.path);
  console.log("Logeado:", loggedIn.value);

  if (!loggedIn.value && !rutasPublicas.includes(to.path)) {
    return navigateTo("/login");
  }
});