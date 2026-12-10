import { MinusIcon, PlusIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuantityStepperProps {
  quantity: number
  maximumQuantity: number
  onQuantityChange: (newQuantity: number) => void
}

function QuantityStepper({ quantity, maximumQuantity, onQuantityChange }: QuantityStepperProps) {
  return (
    <div className="quantity_stepper">
      <Button
        variant="outline"
        size="icon"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onQuantityChange(quantity - 1)}>
        <MinusIcon />
      </Button>

      <span className="quantity_value">{quantity}</span>

      <Button
        variant="outline"
        size="icon"
        aria-label="Increase quantity"
        disabled={quantity >= maximumQuantity}
        onClick={() => onQuantityChange(quantity + 1)}>
        <PlusIcon />
      </Button>
    </div>
  )
}

export default QuantityStepper