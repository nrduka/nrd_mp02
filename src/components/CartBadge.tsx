import { Link } from 'react-router-dom'
import { ShoppingCartIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCartSummary } from '../hooks/useCartSummary'

function CartBadge() {
  const { itemCount } = useCartSummary()

  return (
    <Button variant="outline" asChild>
      <Link to="/cart" aria-label={`Cart, ${itemCount} items`}>
        <ShoppingCartIcon />
        <span className="cart_badge_label">Cart</span>
        {itemCount > 0 && <Badge>{itemCount}</Badge>}
      </Link>
    </Button>
  )
}

export default CartBadge