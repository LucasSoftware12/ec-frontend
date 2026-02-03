import { useMemo, useState } from 'react'
import { useCartStore } from '@/store/useCartStore'
import { useCheckoutStore } from '@/store/useCheckoutStore'
import { useAuthStore } from '@/store/useAuthStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import MercadoPagoButton from '@/components/checkout/MercadoPagoButton'
import { Separator } from '@/components/ui/separator'
import { OrderService } from '@/services/order.service'
import { useToast } from '@/hooks/use-toast'

export default function StepConfirmation() {
  const { items, total } = useCartStore()
  const { formData, paymentMethod, setStep } = useCheckoutStore()
  const { user } = useAuthStore()

  const totalWithTax = total * 1.1
  // State for order creation
  const [isCreatingOrder, setIsCreatingOrder] = useState(false)
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null)
  const { toast } = useToast()



  const handleCreateOrder = async () => {
    console.log('StepConfirmation starting handleCreateOrder...')
    console.log('formData in store:', formData)
    console.log('paymentMethod in store:', paymentMethod)

    setIsCreatingOrder(true)
    try {
      const orderData = {
        items: items.map(item => ({
          sku: item.product.id,
          productId: item.product.id,
          name: item.product.name,
          image: item.product.image,
          unitPrice: Math.round(item.product.price * 100), // Convert to cents
          quantity: item.quantity
        })),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
        notes: `Cliente: ${formData.name || user?.name} (${formData.email || user?.email}) - Tel: ${formData.phone}`,
        
        // New fields - Using user fallback if formData is missing (e.g. due to disabled fields in StepInfo)
        fullName: formData.name || user?.name || '',
        email: formData.email || user?.email || '',
        phone: formData.phone || '',
        address: formData.address || '',
        city: formData.city || '',
        province: formData.province || '', 
        country: 'Argentina', 
        postalCode: formData.postalCode || '',
        dni: formData.dni || '',
        paymentMethod: paymentMethod,

        shippingTotal: 0,
        taxTotal: Math.round(total * 0.1 * 100), // Convert to cents
        discountTotal: 0,
        currency: 'ARS'
      }

      console.log('SENDING orderData to backend:', orderData)

      const order = await OrderService.createOrder(orderData)
      console.log('Order created successfully, received:', order)
      setCreatedOrderId(order.id)
      
      toast({
        title: "Orden creada",
        description: "Tu orden ha sido registrada correctamente. Procede al pago.",
      })

    } catch (error) {
      console.error('Error creating order:', error)
      toast({
        variant: "destructive",
        title: "Error al crear la orden",
        description: "Hubo un problema al procesar tu pedido. Intenta nuevamente.",
      })
    } finally {
      setIsCreatingOrder(false)
    }
  }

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
            <Button variant="outline" onClick={() => setStep(2)} disabled={isCreatingOrder || !!createdOrderId}>
            Anterior
            </Button>
        </div>
        
        {!createdOrderId ? (
             <Button 
             className="w-full bg-primary hover:bg-primary/90" 
             size="lg" 
             onClick={handleCreateOrder} 
             disabled={isCreatingOrder}
           >
             {isCreatingOrder ? (
                 <>Created Order...</>
             ) : (
                 <>Confirmar Pedido</>
             )}
           </Button>
        ) : (
            <div className="w-full space-y-4">
                <div className="bg-green-50 text-green-700 p-4 rounded-md text-center text-sm">
                    ¡Orden #{createdOrderId.slice(0, 8)} creada! Finaliza el pago abajo.
                </div>
                {paymentMethod === 'mercadopago' && (
                <MercadoPagoButton 
                    orderId={createdOrderId}
                    amount={Number(totalWithTax.toFixed(2))}
                    items={items}
                    payer={{
                        name: formData.name,
                        email: formData.email
                    }}
                />
                )}
            </div>
        )}
      </CardFooter>
    </Card>
  )
}
