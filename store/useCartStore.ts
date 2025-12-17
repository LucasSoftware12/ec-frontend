import { create } from 'zustand'
import { useAuthStore } from './useAuthStore'
import { Product } from '@/types/product'

interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  items: CartItem[]
  total: number
  isLoading: boolean
  error: string | null

  getCart: () => Promise<void>
  addToCart: (product: Product, quantity?: number) => Promise<void>
  removeFromCart: (productId: string) => Promise<void>
  updateQuantity: (productId: string, quantity: number) => Promise<void>
  clearCart: () => void
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  total: 0,
  isLoading: false,
  error: null,

  getCart: async () => {
    const user = useAuthStore.getState().user
    if (!user) return

    set({ isLoading: true, error: null })
    try {
      const res = await fetch(`${API_URL}/cart/${user.id}`)
      if (!res.ok) throw new Error('Error fetching cart')
      const data = await res.json()

      const mappedItems = data.items.items.map((item: any) => ({
        product: {
          id: item.sku,
          name: item.name || 'Product',
          price: item.unitPrice,
          image: item.image || '/placeholder.jpg',
          description: '',
          category: '',
          stock: 0,
          rating: 0,
          reviews: 0,
          featured: false,
          sale: false,
          images: [],
        },
        quantity: item.quantity,
      }))

      set({ items: mappedItems, total: data.items.total })
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ isLoading: false })
    }
  },

  addToCart: async (product: Product, quantity = 1) => {
    const user = useAuthStore.getState().user
    if (!user) {
      console.error('User not logged in')
      return
    }

    set({ isLoading: true, error: null })
    try {
      const res = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          item: {
            sku: product.id,
            quantity,
            unitPrice: product.price,
            name: product.name,
            image: product.image,
          },
        }),
      })

      if (!res.ok) throw new Error('Error adding to cart')

      await get().getCart()
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ isLoading: false })
    }
  },

  removeFromCart: async (productId: string) => {
    const user = useAuthStore.getState().user
    if (!user) return

    const currentItems = get().items
    const newItems = currentItems.filter((item) => item.product.id !== productId)

    const cartDto = {
      userId: user.id,
      items: newItems.map((i) => ({
        sku: i.product.id,
        quantity: i.quantity,
        unitPrice: i.product.price,
        name: i.product.name,
        image: i.product.image,
      })),
      total: 0,
    }

    set({ isLoading: true, error: null })
    try {
      await fetch(`${API_URL}/cart/update`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, cart: cartDto }),
      })
      await get().getCart()
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ isLoading: false })
    }
  },

  updateQuantity: async (productId: string, quantity: number) => {
    const user = useAuthStore.getState().user
    if (!user) return

    if (quantity <= 0) {
      return get().removeFromCart(productId)
    }

    const currentItems = get().items
    const newItems = currentItems.map((item) => (item.product.id === productId ? { ...item, quantity } : item))

    const cartDto = {
      userId: user.id,
      items: newItems.map((i) => ({
        sku: i.product.id,
        quantity: i.quantity,
        unitPrice: i.product.price,
        name: i.product.name,
        image: i.product.image,
      })),
      total: 0,
    }

    set({ isLoading: true, error: null })
    try {
      await fetch(`${API_URL}/cart/update`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, cart: cartDto }),
      })
      await get().getCart()
    } catch (error: any) {
      set({ error: error.message })
    } finally {
      set({ isLoading: false })
    }
  },

  clearCart: () => set({ items: [], total: 0 }),
}))
