import { useMemo } from 'react'
import { useCartStore } from '@/store/useCartStore'
import { useCheckoutStore } from '@/store/useCheckoutStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import MercadoPagoButton from '@/components/checkout/MercadoPagoButton'
import { Separator } from '@/components/ui/separator'

export default function StepConfirmation() {
  const { items, total } = useCartStore()
  const { formData, paymentMethod, setStep } = useCheckoutStore()

  const totalWithTax = total * 1.1
  const orderId = useMemo(() => `order-${Date.now()}`, [])

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-none border-0 sm:border sm:shadow-sm">
      <CardHeader>
        <CardTitle>Confirmación del Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Order Summary */}
        <div>
          <h3 className="font-semibold mb-2">Resumen de Productos</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-sm">
                <span>{item.product.name} x {item.quantity}</span>
                <span>${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <Separator className="my-2" />
            <div className="flex justify-between font-bold">
              <span>Total a Pagar</span>
              <span>${totalWithTax.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div>
          <h3 className="font-semibold mb-2">Datos de Envío</h3>
          <div className="text-sm text-muted-foreground grid grid-cols-2 gap-2">
            <div>
              <span className="font-medium text-foreground">Nombre:</span> {formData.name}
            </div>
            <div>
              <span className="font-medium text-foreground">Email:</span> {formData.email}
            </div>
            <div>
              <span className="font-medium text-foreground">Teléfono:</span> {formData.phone}
            </div>
            <div>
              <span className="font-medium text-foreground">Dirección:</span> {formData.address}
            </div>
            <div>
              <span className="font-medium text-foreground">Ciudad:</span> {formData.city}
            </div>
            <div>
              <span className="font-medium text-foreground">CP:</span> {formData.postalCode}
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <h3 className="font-semibold mb-2">Método de Pago</h3>
          <p className="text-sm text-muted-foreground capitalize">{paymentMethod}</p>
        </div>

      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="w-full flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}>
            Anterior
            </Button>
        </div>
        
        <div className="w-full">
            {paymentMethod === 'mercadopago' && (
            <MercadoPagoButton 
                orderId={orderId}
                amount={Number(totalWithTax.toFixed(2))}
                items={items}
                payer={{
                    name: formData.name,
                    email: formData.email
                }}
            />
            )}
        </div>
      </CardFooter>
    </Card>
  )
}
