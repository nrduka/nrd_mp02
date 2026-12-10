import { Link } from 'react-router-dom'
import { ShoppingCartIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import CartItemRow from '../components/CartItemRow'
import CartSummaryCard from '../components/CartSummaryCard'
import ClearCartButton from '../components/ClearCartButton'
import { useCartStore } from '../store/cartStore'

function CartPage() {
  const cartItems = useCartStore((state) => state.cartItems)

  if (cartItems.length === 0) {
    return (
      <section className="empty_state">
        <ShoppingCartIcon className="empty_state_icon" />
        <h1 className="page_title">Your cart is empty.</h1>
        <p className="muted_text">Find a plushie or figure you like and add it here.</p>
        <Button asChild>
          <Link to="/">Browse toys</Link>
        </Button>
      </section>
    )
  }

  return (
    <section className="page_section">
      <div className="cart_page_header">
        <h1 className="page_title">Your Cart</h1>
        <ClearCartButton />
      </div>

      <div className="cart_layout">
        <div className="cart_list">
          {cartItems.map((cartItem, index) => (
            <div key={cartItem.toy.id}>
              {index > 0 && <Separator />}
              <CartItemRow cartItem={cartItem} />
            </div>
          ))}
        </div>

        <aside>
          <CartSummaryCard />
        </aside>
      </div>
    </section>
  )
}

export default CartPage