'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import {
  User,
  Package,
  CreditCard,
  MapPin,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
  Calendar,
  Clock,
  Shield,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { formatCurrency, formatDate } from '@/lib/utils'

const mockActiveRentals = [
  {
    id: '1',
    productName: 'iPhone 15 Pro Max',
    image: '📱',
    startDate: '2024-01-15',
    endDate: '2024-01-22',
    status: 'ACTIVE',
    dailyRate: 3500,
  },
  {
    id: '2',
    productName: 'MacBook Pro 16inch',
    image: '💻',
    startDate: '2024-01-10',
    endDate: '2024-01-24',
    status: 'ACTIVE',
    dailyRate: 5000,
  },
]

const mockOrders = [
  {
    id: '1',
    orderNumber: 'RT-ABC123-DEF',
    date: '2024-01-15',
    total: 24500,
    status: 'DELIVERED',
    items: 2,
  },
  {
    id: '2',
    orderNumber: 'RT-GHI456-JKL',
    date: '2024-01-10',
    total: 35000,
    status: 'COMPLETED',
    items: 1,
  },
]

const mockWishlist = [
  { id: '1', name: 'iPad Pro 12.9inch M2', price: 45000, image: '📲' },
  { id: '2', name: 'Apple Watch Ultra 2', price: 28000, image: '⌚' },
]

export default function DashboardPage({
  params: Promise<{ locale: string }>
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = require('next/navigation').useParams()
  const t = useTranslations('account')

  const menuItems = [
    { icon: Package, label: t('rentals.active'), href: '#rentals' },
    { icon: Calendar, label: t('orders.title'), href: '#orders' },
    { icon: Heart, label: t('wishlist.title'), href: '#wishlist' },
    { icon: CreditCard, label: t('payments.title'), href: '#payments' },
    { icon: MapPin, label: t('addresses.title'), href: '#addresses' },
    { icon: Settings, label: t('settings.title'), href: '#settings' },
  ]

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    山
                  </div>
                  <div>
                    <p className="font-semibold">山田 太郎</p>
                    <p className="text-sm text-muted-foreground">tanaka@example.com</p>
                  </div>
                </div>
                <Separator className="mb-4" />
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-secondary"
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  ))}
                  <Separator className="my-2" />
                  <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10 w-full">
                    <LogOut className="h-4 w-4" />
                    {locale === 'ja' ? 'ログアウト' : 'Logout'}
                  </button>
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{t('rentals.active')}</p>
                      <p className="text-3xl font-bold">2</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                      <Package className="h-6 w-6 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {locale === 'ja' ? '保有ポイント' : 'Points'}
                      </p>
                      <p className="text-3xl font-bold">1,250</p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
                      <Shield className="h-6 w-6 text-warning" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {locale === 'ja' ? 'メンバーシップ' : 'Membership'}
                      </p>
                      <p className="text-lg font-bold">FREE</p>
                    </div>
                    <Badge variant="outline">
                      {locale === 'ja' ? 'アップグレード' : 'Upgrade'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Active Rentals */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{t('rentals.active')}</CardTitle>
                <Button variant="ghost" size="sm">
                  {locale === 'ja' ? 'すべて見る' : 'View All'}
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockActiveRentals.map((rental) => (
                    <div
                      key={rental.id}
                      className="flex items-center gap-4 p-4 rounded-lg border bg-card"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-secondary text-3xl">
                        {rental.image}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{rental.productName}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(rental.startDate, locale === 'ja' ? 'ja-JP' : 'en-US')} -{' '}
                            {formatDate(rental.endDate, locale === 'ja' ? 'ja-JP' : 'en-US')}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="success">{rental.status}</Badge>
                        <p className="text-sm font-medium mt-1">
                          {formatCurrency(rental.dailyRate)}/日
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{t('orders.title')}</CardTitle>
                <Button variant="ghost" size="sm">
                  {locale === 'ja' ? 'すべて見る' : 'View All'}
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 rounded-lg border bg-card"
                    >
                      <div>
                        <p className="font-mono text-sm">{order.orderNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(order.date, locale === 'ja' ? 'ja-JP' : 'en-US')}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={
                            order.status === 'DELIVERED'
                              ? 'success'
                              : order.status === 'COMPLETED'
                              ? 'secondary'
                              : 'outline'
                          }
                        >
                          {order.status}
                        </Badge>
                        <p className="text-sm font-medium mt-1">
                          {formatCurrency(order.total)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Wishlist */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{t('wishlist.title')}</CardTitle>
                <Button variant="ghost" size="sm">
                  {locale === 'ja' ? 'すべて見る' : 'View All'}
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockWishlist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-4 rounded-lg border bg-card"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-2xl">
                        {item.image}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm font-medium">
                          {formatCurrency(item.price)}/月
                        </p>
                      </div>
                      <Button size="sm">{locale === 'ja' ? 'レンタル' : 'Rent'}</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}