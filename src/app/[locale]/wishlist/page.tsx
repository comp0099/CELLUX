'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Heart, Trash2, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

const mockWishlist = [
  {
    id: '1',
    slug: 'ipad-pro-12.9-m4',
    name: 'iPad Pro 12.9inch M4',
    brand: 'Apple',
    image: '📲',
    priceDaily: 2500,
    priceMonthly: 45000,
    available: true,
  },
  {
    id: '2',
    slug: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    brand: 'Apple',
    image: '⌚',
    priceDaily: 1500,
    priceMonthly: 28000,
    available: true,
  },
  {
    id: '3',
    slug: 'galaxy-s24-ultra',
    name: 'Galaxy S24 Ultra',
    brand: 'Samsung',
    image: '📱',
    priceDaily: 3000,
    priceMonthly: 55000,
    available: false,
  },
]

export default function WishlistPage() {
  const params = useParams()
  const locale = params.locale as string
  const t = useTranslations('account.wishlist')

  if (mockWishlist.length === 0) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center">
        <div className="text-center">
          <Heart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">{t('empty')}</h2>
          <Button asChild>
            <Link href={`/${locale}/products`}>
              {locale === 'ja' ? '製品を浏览' : 'Browse Products'}
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">{t('title')}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockWishlist.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="relative aspect-square bg-secondary">
                <div className="flex h-full items-center justify-center text-6xl">
                  {item.image}
                </div>
                {!item.available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-medium">
                      {locale === 'ja' ? '在庫切れ' : 'Out of Stock'}
                    </span>
                  </div>
                )}
                <button className="absolute top-3 right-3 h-10 w-10 rounded-full bg-white flex items-center justify-center shadow-md">
                  <Heart className="h-5 w-5 text-destructive fill-destructive" />
                </button>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">{item.brand}</p>
                <h3 className="font-semibold mb-2">{item.name}</h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-lg font-bold text-primary">
                    {formatCurrency(item.priceDaily)}
                  </span>
                  <span className="text-sm text-muted-foreground">/日</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1" disabled={!item.available}>
                    <ShoppingCart className="h-4 w-4 mr-1" />
                    {locale === 'ja' ? 'レンタル' : 'Rent'}
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}