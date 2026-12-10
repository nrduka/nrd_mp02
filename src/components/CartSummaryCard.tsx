import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { FREE_SHIPPING_MINIMUM, useCartSummary } from '../hooks/useCartSummary'
import { formatPeso } from '../utils/format'

function CartSummaryCard() {
  const { itemCount, subtotal, shippingFee, total } = useCartSummary()
  const amountLeftForFreeShipping = FREE_SHIPPING_MINIMUM - subtotal

  function handleCheckoutClick() {
    toast.info('Checkout is not part of this demo store.')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3 text-sm">
        <div className="summary_line">
          <span>Items ({itemCount})</span>
          <span>{formatPeso(subtotal)}</span>
        </div>
        <div className="summary_line">
          <span>Shipping</span>
          <span>{shippingFee === 0 ? 'Free' : formatPeso(shippingFee)}</span>
        </div>

        {amountLeftForFreeShipping > 0 && (
          <p className="muted_text">
            Add {formatPeso(amountLeftForFreeShipping)} more for free shipping.
          </p>
        )}

        <Separator />

        <div className="summary_total">
          <span>Total</span>
          <span>{formatPeso(total)}</span>
        </div>
      </CardContent>

      <CardFooter>
        <Button className="w-full" onClick={handleCheckoutClick}>Checkout</Button>
      </CardFooter>
    </Card>
  )
}

export default CartSummaryCard