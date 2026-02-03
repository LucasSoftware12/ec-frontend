'use client'

import React, { useState, useEffect } from 'react'
import { Download, Calendar, RefreshCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DashboardStatsCards } from './components/DashboardStatsCards'
import { DashboardCharts } from './components/DashboardCharts'
import { DashboardService, DashboardStats, ActivityData } from '@/services/dashboard.service'
import { useToast } from '@/hooks/use-toast'

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    activeUsers: 0,
    pendingOrders: 0,
    monthlyRevenue: 0,
    productsChange: 0,
    usersChange: 0,
    ordersChange: 0,
    revenueChange: 0,
  })
  const [activityData, setActivityData] = useState<ActivityData[]>([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week')
  const { toast } = useToast()

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsData, activity] = await Promise.all([DashboardService.getStats(), DashboardService.getActivityData(timeRange)])
      setStats(statsData)
      setActivityData(activity)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudieron cargar los datos del dashboard',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    // Periodic refresh every 60 seconds
    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [timeRange])

  const handleExport = () => {
    // Simple CSV export
    const headers = ['Fecha', 'Ventas', 'Usuarios']
    const csvContent = [headers.join(','), ...activityData.map((row) => `${row.name},${row.ventas},${row.usuarios}`)].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `dashboard_report_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: 'Exportación exitosa',
      description: 'El reporte se ha descargado correctamente',
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Resumen de actividad y métricas clave</p>
        </div>

        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={(v: any) => setTimeRange(v)}>
            <SelectTrigger className="w-[180px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Seleccionar periodo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Última Semana</SelectItem>
              <SelectItem value="month">Último Mes</SelectItem>
              <SelectItem value="year">Último Año</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" onClick={fetchData} disabled={loading}>
            <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>

          <Button onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <DashboardStatsCards stats={stats} loading={loading} />

      {/* Charts Section */}
      <DashboardCharts data={activityData} loading={loading} />
    </div>
  )
}
