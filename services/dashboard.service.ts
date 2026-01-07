import { ProductService } from './product.service'
import { UserService } from './user.service'
import { Product } from '@/types/product'
import { User } from '@/types/user'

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

export const DashboardService = {
  async getStats(): Promise<DashboardStats> {
    try {
      // Parallel fetch for better performance
      const [productsData, usersData] = await Promise.all([
        ProductService.getAll({ limit: 1 }),
        UserService.getAll({ limit: 1, isActive: true })
      ])

      // Mock data for Orders and Revenue as endpoints are not yet available
      const pendingOrders = 45 // Mocked
      const monthlyRevenue = 12450 // Mocked

      return {
        totalProducts: productsData.total,
        activeUsers: usersData.total,
        pendingOrders,
        monthlyRevenue,
        productsChange: 12, // Mocked percentage
        usersChange: 5,     // Mocked percentage
        ordersChange: -2,   // Mocked percentage
        revenueChange: 18   // Mocked percentage
      }
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
      // Return fallback data in case of error
      return {
        totalProducts: 0,
        activeUsers: 0,
        pendingOrders: 0,
        monthlyRevenue: 0,
        productsChange: 0,
        usersChange: 0,
        ordersChange: 0,
        revenueChange: 0
      }
    }
  },

  async getActivityData(range: 'week' | 'month' | 'year'): Promise<ActivityData[]> {
    // Mock historical data for charts
    // In a real scenario, this would call an analytics endpoint
    const data: ActivityData[] = [
      { name: 'Lun', ventas: 4000, usuarios: 2400 },
      { name: 'Mar', ventas: 3000, usuarios: 1398 },
      { name: 'Mie', ventas: 2000, usuarios: 9800 },
      { name: 'Jue', ventas: 2780, usuarios: 3908 },
      { name: 'Vie', ventas: 1890, usuarios: 4800 },
      { name: 'Sab', ventas: 2390, usuarios: 3800 },
      { name: 'Dom', ventas: 3490, usuarios: 4300 },
    ]
    return new Promise((resolve) => setTimeout(() => resolve(data), 500))
  }
}
