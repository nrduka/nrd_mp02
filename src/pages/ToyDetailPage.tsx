import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeftIcon, ShoppingCartIcon, StarIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import QuantityStepper from '../components/QuantityStepper'
import { TOYS } from '../data/toys'
import { useCartStore } from '../store/cartStore'
import { formatPeso } from '../utils/format'
import { getById } from '../utils/getById'

const LOW_STOCK_LIMIT = 5

function getStockMessage(stockCount: number): string {
  if (stockCount === 0) return 'Out of stock'
  if (stockCount <= LOW_STOCK_LIMIT) return `Only ${stockCount} left`
  return 'In stock'
}

function ToyDetailPage() {
  const { id } = useParams() // always a string from the URL, or undefined
  const [selectedQuantity, setSelectedQuantity] = useState(1)
  const cartItems = useCartStore((state) => state.cartItems)
  const addToCart = useCartStore((state) => state.addToCart)

  const toy = getById(TOYS, id || '')

  if (!toy) {
    return (
      <section className="empty_state">
        <h1 className="page_title">Toy not found.</h1>
        <p className="muted_text">We couldn't find that toy. It may have been removed.</p>
        <Button asChild>
          <Link to="/">Back to toys</Link>
        </Button>
      </section>
    )
  }

  const cartItemForThisToy = cartItems.find((cartItem) => cartItem.toy.id === toy.id)
  const quantityInCart = cartItemForThisToy ? cartItemForThisToy.quantity : 0
  const remainingStock = toy.stockCount - quantityInCart

  function handleAddToCartClick() {
    if (!toy) return
    addToCart(toy, selectedQuantity)
    toast.success(`${selectedQuantity} × ${toy.name} added to cart`)
    setSelectedQuantity(1)
  }

  return (
    <section className="page_section">
      <Button variant="ghost" asChild className="self-start">
        <Link to="/">
          <ArrowLeftIcon />
          Back to toys
        </Link>
      </Button>

      <div className="detail_grid">
        <img src={toy.image} alt={toy.name} className="detail_image" />

        <div className="detail_info">
          <div className="detail_badges">
            <Badge variant="secondary">{toy.series}</Badge>
            <Badge variant="outline">{toy.category}</Badge>
          </div>

          <h1 className="detail_title">{toy.name}</h1>

          <p className="detail_rating">
            <StarIcon className="rating_star" />
            {toy.rating} · Ages {toy.minimumAge}+ · {toy.brand}
          </p>

          <p className="detail_price">{formatPeso(toy.price)}</p>

          <Badge variant={toy.stockCount === 0 ? 'destructive' : 'outline'} className="self-start">
            {getStockMessage(toy.stockCount)}
          </Badge>

          <p>{toy.description}</p>

          <ul className="detail_highlights">
            {toy.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          {quantityInCart > 0 && (
            <p className="detail_in_cart">You already have {quantityInCart} in your cart.</p>
          )}

          {remainingStock > 0 ? (
            <div className="detail_actions">
              <QuantityStepper
                quantity={selectedQuantity}
                maximumQuantity={remainingStock}
                onQuantityChange={setSelectedQuantity}/>
              <Button className="flex-1" onClick={handleAddToCartClick}>
                <ShoppingCartIcon />
                Add to cart
              </Button>
            </div>
          ) : (
            <Button disabled>{toy.stockCount === 0 ? 'Out of stock' : 'All available stock is in your cart'}</Button>
          )}
        </div>
      </div>
    </section>
  )
}

export default ToyDetailPage