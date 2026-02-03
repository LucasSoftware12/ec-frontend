import { useAuthStore } from '@/store/useAuthStore'

export interface DashboardStats {
  totalProducts: number
  activeUsers: number
  pendingOrders: number
  monthlyRevenue: number
  productsChange: number
  usersChange: number
  ordersChange: number
  revenueChange: number
}

export interface ActivityData {
  name: string
  ventas: number
  usuarios: number
}

const API_URL = 'http://localhost:8080'

export const DashboardService = {
  async getStats(): Promise<DashboardStats> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard stats')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      return {
        totalProducts: 0,
        activeUsers: 0,
        pendingOrders: 0,
        monthlyRevenue: 0,
        productsChange: 0,
        usersChange: 0,
        ordersChange: 0,
        revenueChange: 0,
      }
    }
  },

  async getActivityData(range: 'week' | 'month' | 'year'): Promise<ActivityData[]> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/dashboard/activity?range=${range}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard activity')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching dashboard activity:', error)
      return []
    }
  },
}
