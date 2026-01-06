import Cookies from 'js-cookie'

const API_URL = 'http://localhost:8080'

export interface Category {
  id: string
  name: string
  // Add other fields if needed
}

export const CategoryService = {
  async getAll(): Promise<Category[]> {
    try {
      const response = await fetch(`${API_URL}/category`)
      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }
      const data = await response.json()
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
}
