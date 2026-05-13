'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  FileText,
  Settings,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  UserPlus,
  Box,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const stats = [
  { label: '総売上', value: '¥12,450,000', change: '+12.5%', trend: 'up' },
  { label: '注文数', value: '1,234', change: '+8.2%', trend: 'up' },
  { label: 'ユーザー数', value: '5,678', change: '+5.1%', trend: 'up' },
  { label: '製品数', value: '89', change: '-2', trend: 'down' },
]

const recentOrders = [
  { id: '1', user: '田中 太郎', product: 'iPhone 15 Pro Max', amount: 24500, status: 'PENDING' },
  { id: '2', user: '佐藤 美咲', product: 'MacBook Pro 16"', amount: 35000, status: 'SHIPPED' },
  { id: '3', user: '鈴木 一郎', product: 'iPad Pro 12.9"', amount: 18000, status: 'DELIVERED' },
]

const topProducts = [
  { name: 'iPhone 15 Pro Max', rentals: 234, revenue: 819000 },
  { name: 'MacBook Pro 16"', rentals: 156, revenue: 936000 },
  { name: 'iPad Pro 12.9"', rentals: 89, revenue: 400500 },
]

const sidebarItems = [
  { icon: LayoutDashboard, label: 'ダッシュボード', href: '/admin' },
  { icon: Package, label: '製品管理', href: '/admin/products' },
  { icon: ShoppingCart, label: '注文管理', href: '/admin/orders' },
  { icon: Users, label: 'ユーザー管理', href: '/admin/users' },
  { icon: BarChart3, label: '分析', href: '/admin/analytics' },
  { icon: FileText, label: 'CMS', href: '/admin/cms' },
  { icon: Settings, label: '設定', href: '/admin/settings' },
]

export default function AdminPage({
  params: Promise<{ locale: string }>
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = require('next/navigation').useParams()
  const t = useTranslations('admin')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-16 left-0 z-40 p-4">
        <Button variant="outline" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 top-16 z-30 w-64 bg-white border-r transform transition-transform lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-4 space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 p-8 pt-20 lg:pt-8">
          <div className="container mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl font-bold">{t('dashboard.title')}</h1>
              <p className="text-muted-foreground">
                {locale === 'ja' ? ' Overview of your store' : 'Overview of your store'}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <Card key={stat.label}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                        <p className="text-2xl font-bold mt-1">{stat.value}</p>
                      </div>
                      <div
                        className={`flex items-center gap-1 text-sm ${
                          stat.trend === 'up' ? 'text-success' : 'text-destructive'
                        }`}
                      >
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                        {stat.change}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts and Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Recent Orders */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('orders.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                      >
                        <div>
                          <p className="font-medium">{order.user}</p>
                          <p className="text-sm text-muted-foreground">{order.product}</p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant={
                              order.status === 'PENDING'
                                ? 'warning'
                                : order.status === 'SHIPPED'
                                ? 'info'
                                : 'success'
                            }
                          >
                            {order.status}
                          </Badge>
                          <p className="text-sm font-medium mt-1">¥{order.amount.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full mt-4">
                    {locale === 'ja' ? 'すべて見る' : 'View All'}
                  </Button>
                </CardContent>
              </Card>

              {/* Top Products */}
              <Card>
                <CardHeader>
                  <CardTitle>
                    {locale === 'ja' ? '人気製品' : 'Top Products'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProducts.map((product, index) => (
                      <div
                        key={product.name}
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary/50"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {product.rentals} {locale === 'ja' ? 'レンタル' : 'rentals'}
                            </p>
                          </div>
                        </div>
                        <p className="font-semibold">¥{product.revenue.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center gap-2">
                <Package className="h-6 w-6" />
                <span>{t('products.add')}</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <ShoppingBag className="h-6 w-6" />
                <span>{t('orders.title')}</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <UserPlus className="h-6 w-6" />
                <span>{t('users.title')}</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center gap-2">
                <Box className="h-6 w-6" />
                <span>{t('products.stock')}</span>
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}