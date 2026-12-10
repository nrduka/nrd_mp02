import { Link } from 'react-router-dom'
import { ShoppingCartIcon, StarIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { useCartStore } from '../store/cartStore'
import { formatPeso } from '../utils/format'
import type { Toy } from '../types'

interface ToyCardProps {
  toy: Toy
}

function ToyCard({ toy }: ToyCardProps) {
  const addToCart = useCartStore((state) => state.addToCart)
  const isOutOfStock = toy.stockCount === 0

  function handleAddToCartClick() {
    addToCart(toy, 1)
    toast.success(`${toy.name} added to cart`)
  }

  return (
    <Card className="h-full pt-0">
      <Link to={`/toys/${toy.id}`} aria-label={`View ${toy.name}`}>
        <img src={toy.image} alt={toy.name} className="toy_card_image" />
      </Link>

      <CardHeader>
        <div className="toy_card_badges">
          <Badge variant="secondary">{toy.series}</Badge>
          <Badge variant="outline">{toy.category}</Badge>
        </div>
        <CardTitle>
          <Link to={`/toys/${toy.id}`} className="toy_card_link">{toy.name}</Link>
        </CardTitle>
        <CardDescription className="flex items-center gap-1">
          <StarIcon className="rating_star" />{toy.rating} · Ages {toy.minimumAge}+
        </CardDescription>
      </CardHeader>

      <CardContent className="mt-auto">
        <p className="toy_card_price">{formatPeso(toy.price)}</p>
      </CardContent>

      <CardFooter>
        <Button className="w-full" disabled={isOutOfStock} onClick={handleAddToCartClick}>
          <ShoppingCartIcon />{isOutOfStock ? 'Out of stock' : 'Add to cart'}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ToyCard