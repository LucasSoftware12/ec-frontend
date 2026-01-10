import { useAuthStore } from '@/store/useAuthStore'

const API_URL = 'http://localhost:8080'

export interface Category {
  id: string
  name: string
  description?: string
  image?: string // Optional for now
  createdAt?: string
  updatedAt?: string
  deletedAt?: string
  isActive?: boolean
}

export const CategoryService = {
  async getAll(params: { deleted?: boolean } = {}): Promise<Category[]> {
    try {
      const query = new URLSearchParams()
      if (params.deleted) query.append('deleted', 'true')

      const response = await fetch(`${API_URL}/category?${query.toString()}`)
      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }
      const data = await response.json()
      // Normalize response
      if (data.categories && Array.isArray(data.categories)) {
        return data.categories
      }
      if (Array.isArray(data)) {
        return data
      }
      return []
    } catch (error) {
      console.error('Error fetching categories:', error)
      return []
    }
  },

  async getById(id: string): Promise<Category> {
    try {
      const response = await fetch(`${API_URL}/category/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch category')
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching category:', error)
      throw error
    }
  },

  async create(data: Partial<Category>): Promise<Category> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/category`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to create category')
      }

      return await response.json()
    } catch (error) {
      console.error('Error creating category:', error)
      throw error
    }
  },

  async update(id: string, data: Partial<Category>): Promise<Category> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/category/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to update category')
      }

      return await response.json()
    } catch (error) {
      console.error('Error updating category:', error)
      throw error
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/category/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to delete category')
      }
    } catch (error) {
      console.error('Error deleting category:', error)
      throw error
    }
  },

  async hardDelete(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/category/${id}?type=physical`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to permanently delete category')
      }
    } catch (error) {
      console.error('Error permanently deleting category:', error)
      throw error
    }
  },

  async restore(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/category/${id}/restore`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to restore category')
      }
    } catch (error) {
      console.error('Error restoring category:', error)
      throw error
    }
  },
}
