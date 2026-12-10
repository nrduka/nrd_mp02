import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartStore } from '../types'

function limitToStock(requestedQuantity: number, stockCount: number): number {
  return Math.min(Math.max(requestedQuantity, 1), stockCount)
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cartItems: [],

      addToCart: (toy, quantity) =>
        set((state) => {
          if (toy.stockCount === 0) return state

          const existingCartItem = state.cartItems.find((cartItem) => cartItem.toy.id === toy.id)

          if (existingCartItem) {
            const combinedQuantity = limitToStock(existingCartItem.quantity + quantity, toy.stockCount)
            return {
              cartItems: state.cartItems.map((cartItem) =>
                cartItem.toy.id === toy.id ? { ...cartItem, quantity: combinedQuantity } : cartItem,
              ),
            }
          }

          const newCartItem = { toy, quantity: limitToStock(quantity, toy.stockCount) }
          return { cartItems: [...state.cartItems, newCartItem] }
        }),

      removeFromCart: (toyId) =>
        set((state) => ({
          cartItems: state.cartItems.filter((cartItem) => cartItem.toy.id !== toyId),
        })),

      updateCartQuantity: (toyId, quantity) =>
        set((state) => {
          if (quantity < 1) {
            return { cartItems: state.cartItems.filter((cartItem) => cartItem.toy.id !== toyId) }
          }

          return {
            cartItems: state.cartItems.map((cartItem) =>
              cartItem.toy.id === toyId
                ? { ...cartItem, quantity: limitToStock(quantity, cartItem.toy.stockCount) }
                : cartItem,
            ),
          }
        }),

      clearCart: () => set({ cartItems: [] }),
    }),
    { name: 'laruan-lane-cart' },
  ),
)