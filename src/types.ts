export enum ToySeries {
  Bfdi = 'BFDI',
  BloxFruits = 'Blox Fruits',
}

export enum ToyCategory {
  Plush = 'Plushies',
  Figure = 'Figures',
  Keychain = 'Keychains',
  BlindBox = 'Blind Boxes',
}

export interface Toy {
  id: string
  name: string
  series: ToySeries
  category: ToyCategory
  brand: string
  minimumAge: number
  price: number
  stockCount: number
  rating: number
  image: string
  description: string
  highlights: string[]
}

export type ToySortOption = 'featured' | 'priceLowToHigh' | 'priceHighToLow' | 'topRated'

export interface ToyFilters {
  searchText: string
  series: string
  category: string
  sortOption: string
}

export interface CartItem {
  toy: Toy
  quantity: number
}

export interface CartStore {
  cartItems: CartItem[]
  addToCart: (toy: Toy, quantity: number) => void
  removeFromCart: (toyId: string) => void
  updateCartQuantity: (toyId: string, quantity: number) => void
  clearCart: () => void
}

export interface CartSummary {
  itemCount: number
  subtotal: number
  shippingFee: number
  total: number
}