'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/utils'

const mockCartItems = [
  {
    id: '1',
    productId: '1',
    name: 'iPhone 15 Pro Max',
    image: '📱',
    rentalPlan: 'DAILY',
    price: 3500,
    quantity: 1,
    startDate: '2024-01-20',
    endDate: '2024-01-27',
    days: 7,
  },
  {
    id: '2',
    productId: '2',
    name: 'MacBook Pro 16inch',
    image: '💻',
    rentalPlan: 'WEEKLY',
    price: 30000,
    quantity: 1,
    startDate: '2024-01-20',
    endDate: '2024-01-27',
    days: 7,
  },
]

export default function CartPage() {
  const params = useParams()
  const locale = params.locale as string
  const t = useTranslations('cart')

  const [items, setItems] = useState(mockCartItems)
  const [couponCode, setCouponCode] = useState('')

  const subtotal = items.reduce((sum, item) => sum + item.price * item.days, 0)
  const deliveryFee = subtotal > 10000 ? 0 : 980
  const tax = Math.floor((subtotal + deliveryFee) * 0.1)
  const total = subtotal + deliveryFee + tax

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    )
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">{t('empty')}</h2>
          <Button asChild>
            <Link href={`/${locale}/products`}>{t('continueShopping')}</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">{t('title')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-secondary text-4xl">
                      {item.image}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.startDate} - {item.endDate} ({item.days}{' '}
                        {locale === 'ja' ? '日間' : 'days'})
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.rentalPlan === 'DAILY'
                          ? 'デイリー'
                          : item.rentalPlan === 'WEEKLY'
                          ? '週間'
                          : '月間'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">
                        {formatCurrency(item.price * item.days)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(item.price)}/
                        {item.rentalPlan === 'DAILY'
                          ? '日'
                          : item.rentalPlan === 'WEEKLY'
                          ? '週'
                          : '月'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeItem(item.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      {t('remove')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button variant="outline" asChild>
              <Link href={`/${locale}/products`}>
                ← {t('continueShopping')}
              </Link>
            </Button>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>
                  {locale === 'ja' ? '注文摘要' : 'Order Summary'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Coupon */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    {t('coupon.title')}
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder={t('coupon.placeholder')}
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button variant="outline">{t('coupon.apply')}</Button>
                  </div>
                </div>

                <Separator />

                {/* Summary */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('subtotal')}</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('deliveryFee')}</span>
                    <span>{deliveryFee === 0 ? '-' : formatCurrency(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{t('tax')}</span>
                    <span>{formatCurrency(tax)}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between font-bold text-lg">
                  <span>{t('total')}</span>
                  <span>{formatCurrency(total)}</span>
                </div>

                <Button size="lg" className="w-full" asChild>
                  <Link href={`/${locale}/checkout`}>
                    {t('checkout')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}