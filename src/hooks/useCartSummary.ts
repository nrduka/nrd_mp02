import { useCartStore } from '../store/cartStore'
import type { CartSummary } from '../types'

export const SHIPPING_FEE = 150
export const FREE_SHIPPING_MINIMUM = 2000

export function useCartSummary(): CartSummary {
  const cartItems = useCartStore((state) => state.cartItems)

  const itemCount = cartItems.reduce((runningCount, cartItem) => runningCount + cartItem.quantity, 0)
  const subtotal = cartItems.reduce((runningSubtotal, cartItem) => runningSubtotal + cartItem.toy.price * cartItem.quantity,0,)
  const shippingFee = itemCount === 0 || subtotal >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_FEE
  const total = subtotal + shippingFee

  return { itemCount, subtotal, shippingFee, total }
}