import { useAuthStore } from '@/store/useAuthStore'
import { User } from '@/types/user'

const API_URL = 'http://localhost:8080'

export interface UserParams {
  page?: number
  limit?: number
  search?: string
  role?: string
  isActive?: boolean
  deleted?: boolean
}

export const UserService = {
  async getAll(params: UserParams = {}): Promise<{ users: User[]; total: number; page: number; lastPage: number }> {
    try {
      const query = new URLSearchParams()
      if (params.page) query.append('page', params.page.toString())
      if (params.limit) query.append('limit', params.limit.toString())
      if (params.search) query.append('search', params.search)
      if (params.role && params.role !== 'all') query.append('role', params.role)
      if (params.isActive !== undefined) query.append('isActive', params.isActive.toString())
      if (params.deleted) query.append('deleted', 'true')

      const token = useAuthStore.getState().accessToken

      const response = await fetch(`${API_URL}/user?${query.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching users:', error)
      throw error
    }
  },

  async update(id: string, data: Partial<User>): Promise<User> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/user/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Failed to update user')
      }

      return await response.json()
    } catch (error) {
      console.error('Error updating user:', error)
      throw error
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/user/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to delete user')
      }
    } catch (error) {
      console.error('Error deleting user:', error)
      throw error
    }
  },

  async restore(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/user/${id}/restore`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to restore user')
      }
    } catch (error) {
      console.error('Error restoring user:', error)
      throw error
    }
  },

  async hardDelete(id: string): Promise<void> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/user/${id}/permanent`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to permanently delete user')
      }
    } catch (error) {
      console.error('Error permanently deleting user:', error)
      throw error
    }
  },
}
