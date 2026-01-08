# Integración de Pagos con MercadoPago

Esta integración utiliza **Checkout Pro** de MercadoPago a través del SDK `sdk-react` y el componente `Wallet`.

## Flujo de Pago

1. **Frontend**: El usuario hace clic en "Proceder al Checkout".
2. **Frontend**: Llama al endpoint `POST /payment/preference` del API Gateway.
3. **Gateway**: Reenvía la solicitud al microservicio `ec-payment`.
4. **Payment Service**: 
   - Crea una "Preferencia" en MercadoPago con los items del carrito.
   - Configura las URLs de retorno (`back_urls`).
   - Devuelve el `preferenceId`.
5. **Frontend**: 
   - Recibe el `preferenceId`.
   - Inicializa el Brick `Wallet` con este ID.
   - El usuario completa el pago en el entorno seguro de MercadoPago.

## Configuración

### Variables de Entorno

**Frontend (`ec-frontend/.env.local`)**:
```bash
NEXT_PUBLIC_MP_PUBLIC_KEY=TEST-tu-public-key
```

**Backend (`ec-payment/.env`)**:
```bash
MP_ACCESS_TOKEN=TEST-tu-access-token
```

## Componentes

- **`MercadoPagoButton.tsx`**: Maneja la lógica de creación de preferencia y renderiza el botón o el Brick de Wallet.
- **`payment.service.ts`**: Servicio para comunicar con el backend.

## Pruebas

Ejecutar pruebas unitarias del componente:
```bash
npm test
```
(O `npx jest` si no hay script de test configurado)
