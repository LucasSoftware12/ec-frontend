# Flujo de Cierre de Sesión (Logout)

Este documento describe el proceso de cierre de sesión implementado en el sistema de administración.

## 1. Descripción General

El proceso de logout asegura que las credenciales del usuario (JWT) sean invalidadas tanto en el cliente (estado) como en el navegador (cookies), previniendo accesos no autorizados posteriores.

## 2. Secuencia de Eventos

1.  **Usuario inicia acción**: El administrador hace clic en "Cerrar Sesión" en el header.
2.  **Llamada al Store**: El componente `AdminHeader` invoca `useAuthStore.getState().logout()`.
3.  **Petición al Servidor (API Route)**:
    - `useAuthStore` realiza una petición `POST` asíncrona a `/api/auth/logout`.
    - **Backend (Next.js API)**: Recibe la petición y ejecuta `cookies().delete('auth_token')`.
    - **Respuesta**: Retorna `200 OK` si la cookie fue eliminada.
4.  **Limpieza de Estado Local**:
    - Independientemente del resultado de la API (para garantizar la salida del usuario ante errores de red), `useAuthStore` limpia:
      - `user`: null
      - `accessToken`: null
      - `isAuthenticated`: false
    - `sessionStorage` es actualizado automáticamente.
5.  **Redirección**:
    - El componente espera la finalización de la acción y redirige a `/login` usando `router.push('/login')`.

## 3. Estados Posibles

| Estado             | Descripción                                 | Acción del Sistema                                                  |
| :----------------- | :------------------------------------------ | :------------------------------------------------------------------ |
| **Éxito**          | Token eliminado de cookies y estado limpio. | Redirección a `/login`.                                             |
| **Error de Red**   | Fallo al contactar `/api/auth/logout`.      | Se fuerza limpieza local y redirección. Se loguea error en consola. |
| **Token Expirado** | El token ya no era válido.                  | El proceso procede igual (limpieza).                                |

## 4. Seguridad y Middleware

El archivo `middleware.ts` es la barrera final:

- Intercepta cada petición a `/admin/*`.
- Verifica la presencia de la cookie `auth_token`.
- Si la cookie fue eliminada por el proceso de logout, el middleware redirige inmediatamente a `/login`.

## 5. Pruebas de Verificación

- **Acceso post-logout**: Intentar navegar a `/admin` manualmente redirige a `/login`.
- **Persistencia**: Recargar la página después de logout mantiene al usuario fuera.
- **Cookies**: Inspeccionar herramientas de desarrollador -> Application -> Cookies; `auth_token` debe desaparecer.
