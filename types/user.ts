export interface User {
  id: string
  name: string
  email: string
  role: 'ADMIN' | 'USER'
  isActive: boolean
  createdAt: string
  lastLogin?: string
  deletedAt?: string
}
