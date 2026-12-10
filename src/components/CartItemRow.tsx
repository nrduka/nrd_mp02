import { Link } from 'react-router-dom'
import { Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import QuantityStepper from './QuantityStepper'
import { useCartStore } from '../store/cartStore'
import { formatPeso } from '../utils/format'
import type { CartItem } from '../types'

interface CartItemRowProps {
  cartItem: CartItem
}

function CartItemRow({ cartItem }: CartItemRowProps) {
  const updateCartQuantity = useCartStore((state) => state.updateCartQuantity)
  const removeFromCart = useCartStore((state) => state.removeFromCart)

  const { toy, quantity } = cartItem
  const lineTotal = toy.price * quantity

  return (
    <div className="cart_row">
      <Link to={`/toys/${toy.id}`} className="cart_row_image_link">
        <img src={toy.image} alt={toy.name} className="cart_row_image" />
      </Link>

      <div className="cart_row_body">
        <div>
          <Link to={`/toys/${toy.id}`} className="cart_row_name">{toy.name}</Link>
          <p className="small_muted_text">
            {toy.series} · {formatPeso(toy.price)} each
          </p>
        </div>

        <div className="cart_row_actions">
          <QuantityStepper
            quantity={quantity}
            maximumQuantity={toy.stockCount}
            onQuantityChange={(newQuantity) => updateCartQuantity(toy.id, newQuantity)}
          />
          <p className="cart_row_total">{formatPeso(lineTotal)}</p>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Remove ${toy.name}`}
            onClick={() => removeFromCart(toy.id)}>
            <Trash2Icon />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CartItemRow