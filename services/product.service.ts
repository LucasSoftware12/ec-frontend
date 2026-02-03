import { Product } from '@/types/product'

import { useAuthStore } from '@/store/useAuthStore'

const API_URL = 'http://localhost:8080'

// Helper function to get better images
const getProductImage = (name: string, category: string) => {
  const lowerName = name.toLowerCase()

  if (lowerName.includes('phone') || lowerName.includes('celular')) {
    return 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('laptop') || lowerName.includes('macbook') || lowerName.includes('pc')) {
    return 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('shirt') || lowerName.includes('camisa') || lowerName.includes('ropa')) {
    return 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('shoe') || lowerName.includes('zapatilla')) {
    return 'https://images.pexels.com/photos/1478442/pexels-photo-1478442.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('headphone') || lowerName.includes('audifono')) {
    return 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('watch') || lowerName.includes('reloj')) {
    return 'https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg?auto=compress&cs=tinysrgb&w=500'
  }
  if (lowerName.includes('jacket') || lowerName.includes('chaqueta')) {
    return 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=500'
  }

  // Default based on simple category hash or fallback
  return 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=500'
}

export interface ProductParams {
  page?: number
  limit?: number
  search?: string
  categoryId?: string
  isActive?: boolean | 'all'
  deleted?: boolean
  featured?: boolean
}

export const ProductService = {
  async getAll(params: ProductParams = {}): Promise<{ products: Product[]; total: number; page: number; lastPage: number }> {
    try {
      const query = new URLSearchParams()
      if (params.page) query.append('page', params.page.toString())
      if (params.limit) query.append('limit', params.limit.toString())
      if (params.search) query.append('search', params.search)
      if (params.categoryId) query.append('categoryId', params.categoryId)
      if (params.isActive !== undefined) query.append('isActive', params.isActive.toString())
      if (params.deleted) query.append('deleted', 'true')

      const response = await fetch(`${API_URL}/product?${query.toString()}`, {
        cache: 'no-store', // Disable cache for real-time updates
      })

      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }

      const data = await response.json()
      const products = data.products || []

      // Map backend data to frontend Product interface
      const mappedProducts = products.map((item: any) => {
        const imageUrl = !item.image || item.image.includes('placeholder') ? getProductImage(item.name, 'electronics') : item.image

        return {
          id: item.id.toString(),
          name: item.name,
          description: item.description || '',
          price: Number(item.price),
          image: imageUrl,
          images: [imageUrl],
          category: item.category?.name || 'electronics', // Placeholder
          categoryId: item.categoryId,
          stock: typeof item.stock === 'number' ? item.stock : 10,
          isActive: item.isActive,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
          deletedAt: item.deletedAt,
          rating: 4.5,
          reviews: 0,
          featured: false,
          sale: false,
        }
      })

      return {
        products: mappedProducts,
        total: data.total || products.length,
        page: data.page || 1,
        lastPage: data.lastPage || 1,
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      return { products: [], total: 0, page: 1, lastPage: 1 }
    }
  },

  async getCategories(): Promise<any[]> {
    try {
      const response = await fetch(`${API_URL}/category`, {
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }

      const data = await response.json()
      return data.categories || []
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  },

  async getById(id: string): Promise<Product | null> {
    try {
      const response = await fetch(`${API_URL}/product/${id}`, {
        cache: 'no-store',
      })

      if (!response.ok) {
        return null
      }

      const data = await response.json()
      const item = data.product

      if (!item) return null

      // Helper logic to get better images
      const imageUrl = !item.image || item.image.includes('placeholder') ? getProductImage(item.name, 'electronics') : item.image

      return {
        id: item.id.toString(),
        name: item.name,
        description: item.description || '',
        price: Number(item.price),
        image: imageUrl,
        images: [imageUrl],
        category: item.category?.name || 'electronics',
        categoryId: item.categoryId,
        stock: typeof item.stock === 'number' ? item.stock : 10,
        isActive: item.isActive,
        rating: 4.5,
        reviews: 0,
        featured: false,
        sale: false,
      }
    } catch (error) {
      console.error('Error fetching product:', error)
      return null
    }
  },

  async create(productData: any): Promise<Product | null> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/product`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      })

      if (!response.ok) {
        throw new Error('Failed to create product')
      }

      const data = await response.json()
      return data.product
    } catch (error) {
      console.error('Error creating product:', error)
      throw error
    }
  },

  async update(id: string, productData: any): Promise<Product | null> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/product/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      })

      if (!response.ok) {
        throw new Error('Failed to update product')
      }

      const data = await response.json()
      return data.product
    } catch (error) {
      console.error('Error updating product:', error)
      throw error
    }
  },

  async delete(id: string, type: 'logical' | 'physical' = 'logical'): Promise<{ success: boolean; message?: string }> {
    try {
      const token = useAuthStore.getState().accessToken
      const query = type === 'physical' ? '?type=physical' : ''
      const response = await fetch(`${API_URL}/product/${id}${query}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        const data = await response.json()
        return { success: false, message: data.message || 'Error al eliminar el producto' }
      }

      return { success: true }
    } catch (error) {
      console.error('Error deleting product:', error)
      return { success: false, message: 'Error de conexión' }
    }
  },

  async restore(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/product/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ isActive: true }),
      })

      if (!response.ok) {
        throw new Error('Failed to restore product')
      }
    } catch (error) {
      console.error('Error restoring product:', error)
      throw error
    }
  },
}
