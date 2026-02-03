import { Order, OrderParams, OrderResponse, OrderStatus } from '@/types/order'
import { useAuthStore } from '@/store/useAuthStore'

const API_URL = 'http://localhost:8080'



export const OrderService = {
  async createOrder(data: any): Promise<Order> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to create order')
      }

      return await response.json()
    } catch (error) {
      console.error('Error creating order:', error)
      throw error
    }
  },

  async getMyOrders(params: OrderParams = {}): Promise<OrderResponse> {
    try {
      const query = new URLSearchParams()
      if (params.page) query.append('page', params.page.toString())
      if (params.limit) query.append('limit', params.limit.toString())
      if (params.search) query.append('search', params.search)
      if (params.status && params.status !== 'all') query.append('status', params.status)
      if (params.fromDate) query.append('fromDate', params.fromDate)
      if (params.toDate) query.append('toDate', params.toDate)

      const token = useAuthStore.getState().accessToken

      const response = await fetch(`${API_URL}/order/user/my-orders?${query.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch my orders')
      }

      const result = await response.json()

      return {
        orders: result.data || [],
        total: result.meta?.total || 0,
        page: result.meta?.page || 1,
        lastPage: result.meta?.lastPage || 1,
      }
    } catch (error) {
      console.error('Error fetching my orders:', error)
      throw error
    }
  },

  async getAll(params: OrderParams = {}): Promise<OrderResponse> {
    try {
      const query = new URLSearchParams()
      if (params.page) query.append('page', params.page.toString())
      if (params.limit) query.append('limit', params.limit.toString())
      if (params.search) query.append('search', params.search)
      if (params.status && params.status !== 'all') query.append('status', params.status)

      const token = useAuthStore.getState().accessToken

      const response = await fetch(`${API_URL}/order?${query.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch orders')
      }

      const result = await response.json()

      return {
        orders: result.data || [],
        total: result.meta?.total || 0,
        page: result.meta?.page || 1,
        lastPage: result.meta?.lastPage || 1,
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      throw error
    }
  },

  async getById(id: string): Promise<Order> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/order/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch order details')
      }

      return await response.json()
    } catch (error) {
      console.error('Error fetching order details:', error)
      throw error
    }
  },

  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    try {
      const token = useAuthStore.getState().accessToken
      const response = await fetch(`${API_URL}/order/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      })

      if (!response.ok) {
        throw new Error('Failed to update order status')
      }

      return await response.json()
    } catch (error) {
      console.error('Error updating order status:', error)
      throw error
    }
  },
}
