import { useCheckoutStore } from '@/store/useCheckoutStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { CreditCard, Banknote } from 'lucide-react'

export default function StepPayment() {
  const { paymentMethod, setPaymentMethod, setStep } = useCheckoutStore()

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-none border-0 sm:border sm:shadow-sm">
      <CardHeader>
        <CardTitle>Método de Pago</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup 
          defaultValue={paymentMethod} 
          onValueChange={setPaymentMethod}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <RadioGroupItem value="mercadopago" id="mercadopago" className="peer sr-only" />
            <Label
              htmlFor="mercadopago"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
            >
              <CreditCard className="mb-3 h-6 w-6" />
              Mercado Pago
            </Label>
          </div>
          
          {/* Placeholder for future methods */}
          {/* 
          <div>
            <RadioGroupItem value="transfer" id="transfer" className="peer sr-only" />
            <Label
              htmlFor="transfer"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
            >
              <Banknote className="mb-3 h-6 w-6" />
              Transferencia
            </Label>
          </div> 
          */}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setStep(1)}>
          Anterior
        </Button>
        <Button onClick={() => setStep(3)}>
          Siguiente
        </Button>
      </CardFooter>
    </Card>
  )
}
