declare module "#auth-utils" {
  interface User {
    email: string
    nombreCompleto: string
    activo: boolean
    rol: string
  }
}