# Especificación y Documentación: Gestión de Órdenes Reales

Este documento detalla la implementación del sistema de órdenes ("Real Order") cumpliendo con los requisitos de integridad, validación y seguridad.

## 1. Estructura de Datos (Esquema)

La orden se modela en la base de datos PostgreSQL a través de Prisma ORM con la siguiente estructura robusta:

### Tabla `Order` (Encabezado)
| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | UUID | Sí | Identificador único global. |
| `userId` | UUID | Sí | Referencia al cliente (Microservicio `ec-user`). |
| `status` | ENUM | Sí | Estado del ciclo de vida (`PENDING`, `PAID`, `SHIPPED`, etc.). |
| `total` | Integer | Sí | Monto total en centavos (para precisión monetaria). |
| `currency` | String | Sí | Moneda (ej. 'ARS', 'USD'). Default: 'ARS'. |
| `createdAt` | DateTime | Sí | Fecha de creación (Audit). |
| `updatedAt` | DateTime | Sí | Fecha de última modificación (Audit). |
| `notes` | String | No | Notas opcionales del cliente o admin. |
| `idempotencyKey` | String | No | Clave única para prevenir duplicados en retries. |

### Tabla `OrderItem` (Detalle)
| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | UUID | Sí | Identificador del ítem. |
| `orderId` | UUID | Sí | FK a la tabla Order. |
| `sku` | String | Sí | Código de referencia del producto (Snapshot). |
| `name` | String | Sí | Nombre del producto al momento de compra (Snapshot). |
| `unitPrice` | Integer | Sí | Precio unitario congelado. |
| `quantity` | Integer | Sí | Cantidad comprada. |

## 2. Validaciones e Integridad

El servicio `ec-order` implementa validaciones estrictas antes de persistir datos:

*   **Validación de Campos**: Se utiliza `class-validator` para asegurar que `userId`, `items` y totales sean válidos.
*   **Integridad de Productos**:
    *   Antes de crear la orden, el sistema consulta al microservicio `ec-product`.
    *   Verifica que los productos existan y estén activos.
    *   (Opcional) Verifica disponibilidad de stock.
*   **Integridad Transaccional**:
    *   La creación de `Order` y sus `OrderItem` ocurre dentro de una transacción atómica (`prisma.$transaction`). Si falla la inserción de un ítem, se revierte toda la orden.

## 3. Seguridad

*   **Autenticación**: Endpoints protegidos por JWT.
*   **Roles**: Solo ADMIN puede gestionar estados arbitrarios; usuarios solo ven sus órdenes.
*   **Auditoría**: Los campos `createdAt` y `updatedAt` se gestionan automáticamente.
*   **Manejo de Errores**: Excepciones controladas y logs detallados ante fallos de validación o conexión.

## 4. Métodos Implementados

### Creación de Órdenes
*   **Método**: `createOrder(dto)`
*   **Flujo**:
    1.  Recibir DTO.
    2.  Si no hay items, intentar recuperar del Carrito (`ec-cart`).
    3.  Validar items contra `ec-product` (existencia/estado).
    4.  Calcular totales.
    5.  Ejecutar transacción DB.
    6.  Emitir eventos (`order.created`, `payment.create`).

### Actualización
*   **Método**: `updateStatusOrder(dto)`
*   Permite transiciones de estado (ej. PENDING -> PAID).

### Consulta
*   **Método**: `findAll(filters)`
*   Soporta paginación y filtros por estado.

### Cancelación
*   Se maneja como una actualización de estado a `CANCELLED`.

## 5. Ejemplo de Uso (Script de Verificación)

Para crear una orden real que pase todas las validaciones:

```bash
# 1. Login (Obtener Token)
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "adminpassword123"}' | jq -r .access_token)

# 2. Crear Orden
curl -X POST http://localhost:3000/order \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "uuid-del-usuario", 
    "shippingAddress": "Calle 123",
    "items": [
      {
        "productId": "uuid-producto-existente",
        "sku": "SKU-REAL",
        "unitPrice": 1000,
        "quantity": 1
      }
    ]
  }'
```

## Restricciones y Reglas de Negocio
1.  **Moneda**: Todas las operaciones monetarias se almacenan en centavos.
2.  **Stock**: La validación de stock es informativa (warning) por defecto; para bloqueo estricto se requiere habilitar la excepción en `OrderService`.
3.  **Inmutabilidad**: Los ítems de la orden son una copia (snapshot) y no cambian si el producto original se modifica.
