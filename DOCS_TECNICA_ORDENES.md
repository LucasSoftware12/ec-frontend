# Documentación Técnica: Integración de Gestión de Órdenes

## 1. Arquitectura

La solución implementa un flujo completo desde el frontend hasta el microservicio de órdenes (`ec-order`) pasando por el API Gateway (`ec-api-gateway`).

### Diagrama de Flujo
Frontend (Admin) -> API Gateway (REST) -> NATS -> Microservicio de Órdenes -> Base de Datos (PostgreSQL)

## 2. Backend (API Gateway & Microservicios)

### Endpoints Expuestos (API Gateway)
*   **GET /order**: Lista todas las órdenes con paginación y filtros.
    *   Query Params: `page`, `limit`, `search`, `status`.
    *   Auth: Requiere JWT y rol ADMIN.
*   **GET /order/:id**: Obtiene detalles completos de una orden.
*   **PATCH /order/:id/status**: Actualiza el estado de una orden.

### Mensajes NATS
*   `order.findAll`: Nuevo patrón implementado en `ec-order` para búsqueda avanzada.
*   `order.get`: Obtención por ID.
*   `order.updateStatus`: Cambio de estado.

### Modelo de Datos (Prisma)
Se utiliza el modelo `Order` existente, enriquecido con la capacidad de filtrado por estado y búsqueda por ID/UserID en el servicio.

## 3. Frontend

### Servicios
*   **OrderService**: Maneja la comunicación con el API Gateway. Incluye tipado fuerte con TypeScript (`Order`, `OrderItem`, `OrderStatus`).

### Componentes
*   **AdminOrderTable**: Componente principal.
    *   Tabla con columnas sortables (implícito por diseño actual).
    *   Filtros de texto (debounce) y selector de estado.
    *   Paginación numerada.
    *   Sheet (Panel lateral) para detalles sin salir del contexto.
*   **AdminOrdersPage**: Página contenedora (`/admin/orders`).

### Estados y Manejo de Errores
*   Loading states en tabla.
*   Toasts para notificaciones de éxito/error.
*   Manejo de estados vacíos.

## 4. Seguridad
*   Todos los endpoints protegidos por `JwtGuard` y `RolesGuard`.
*   Solo usuarios con rol `ADMIN` pueden acceder.
