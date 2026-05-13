'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import {
  Star,
  Heart,
  Share2,
  ShoppingCart,
  Shield,
  Truck,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/lib/utils'

const product = {
  id: '1',
  slug: 'iphone-15-pro-max',
  nameJa: 'iPhone 15 Pro Max',
  nameEn: 'iPhone 15 Pro Max',
  brand: 'Apple',
  descriptionJa:
    'Titaniumデザイン。A17 Proチップ搭載のプロ仕様。iPhone史上最も軽いプロモデル。',
  descriptionEn:
    'Titanium design with A17 Pro chip. The lightest pro model iPhone has ever made.',
  images: ['/images/products/iphone-15-pro.jpg'],
  priceDaily: 3500,
  priceWeekly: 21000,
  priceMonthly: 65000,
  deposit: 50000,
  rating: 4.8,
  reviewCount: 234,
  availableStock: 10,
  specs: {
    display: '6.7-inch Super Retina XDR',
    chip: 'A17 Pro',
    storage: '256GB',
    camera: '48MP Main + 12MP Ultra Wide + 12MP Telephoto',
    battery: 'All-day battery life',
    '5g': '対応',
    charging: 'MagSafe / USB-C',
    waterproof: 'IP68',
  },
  features: ['5G対応', 'Face ID', 'MagSafe対応', '防水防尘', '緊急SOS'],
  reviews: [
    {
      id: '1',
      user: '田中 太郎',
      rating: 5,
      title: '最高でした！',
      content: '返却期限灵活的でとても助かりました。',
      date: '2024-01-10',
    },
    {
      id: '2',
      user: '佐藤 美咲',
      rating: 4,
      title: ' хороший опыт',
      content: 'Phone was in great condition. Fast delivery.',
      date: '2024-01-08',
    },
  ],
}

export default function ProductDetailPage() {
  const params = useParams()
  const locale = params.locale as string
  const t = useTranslations('products')

  const [selectedImage, setSelectedImage] = useState(0)
  const [rentalPlan, setRentalPlan] = useState<'DAILY' | 'WEEKLY' | 'MONTHLY'>('DAILY')
  const [quantity, setQuantity] = useState(1)

  const currentPrice =
    rentalPlan === 'DAILY'
      ? product.priceDaily
      : rentalPlan === 'WEEKLY'
      ? product.priceWeekly
      : product.priceMonthly

  const rentalLabel = {
    DAILY: t('rental.daily'),
    WEEKLY: t('rental.weekly'),
    MONTHLY: t('rental.monthly'),
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href={`/${locale}/products`} className="hover:text-foreground">
              {locale === 'ja' ? 'ホーム' : 'Home'}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/products`} className="hover:text-foreground">
              Products
            </Link>
            <span>/</span>
            <span className="text-foreground">{locale === 'ja' ? product.nameJa : product.nameEn}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden bg-secondary mb-4">
              <div className="flex h-full items-center justify-center text-8xl">📱</div>
              {product.availableStock > 0 ? (
                <Badge variant="success" className="absolute top-4 left-4">
                  {t('availability.available')}
                </Badge>
              ) : (
                <Badge variant="destructive" className="absolute top-4 left-4">
                  {t('availability.outOfStock')}
                </Badge>
              )}
            </div>
            <div className="flex gap-2">
              {[0, 1, 2, 3].map((index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`h-20 w-20 rounded-lg border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <div className="flex h-full items-center justify-center text-2xl bg-secondary">
                    📱
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
            <h1 className="text-3xl font-bold mb-4">
              {locale === 'ja' ? product.nameJa : product.nameEn}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-warning fill-warning'
                        : 'text-muted'
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating} ({product.reviewCount}{' '}
                {locale === 'ja' ? '件のレビュー' : 'reviews'})
              </span>
            </div>

            <p className="text-muted-foreground mb-6">
              {locale === 'ja' ? product.descriptionJa : product.descriptionEn}
            </p>

            {/* Rental Plan Selector */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">
                {locale === 'ja' ? 'レンタル期間' : 'Rental Period'}
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(['DAILY', 'WEEKLY', 'MONTHLY'] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setRentalPlan(plan)}
                    className={`p-3 rounded-lg border text-center transition-colors ${
                      rentalPlan === plan
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'hover:border-primary'
                    }`}
                  >
                    <p className="font-medium">{rentalLabel[plan]}</p>
                    <p className="text-sm opacity-80">
                      {plan === 'DAILY'
                        ? t('rental.perDay')
                        : plan === 'WEEKLY'
                        ? t('rental.perWeek')
                        : t('rental.perMonth')}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">
                  {formatCurrency(currentPrice)}
                </span>
                <span className="text-muted-foreground">
                  /{' '}
                  {rentalPlan === 'DAILY'
                    ? t('rental.perDay')
                    : rentalPlan === 'WEEKLY'
                    ? t('rental.perWeek')
                    : t('rental.perMonth')}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {t('rental.deposit')}: {formatCurrency(product.deposit)} (
                {locale === 'ja' ? '返却時返金' : 'Refundable on return'})
              </p>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">
                {locale === 'ja' ? '数量' : 'Quantity'}
              </h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.availableStock, quantity + 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button size="lg" className="flex-1">
                <ShoppingCart className="mr-2 h-5 w-5" />
                {t('actions.addToCart')}
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm">
                  {locale === 'ja' ? '保険込み' : 'Insurance Included'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-primary" />
                <span className="text-sm">
                  {locale === 'ja' ? '最短当日配送' : 'Same-day Delivery'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RefreshCw className="h-5 w-5 text-primary" />
                <span className="text-sm">
                  {locale === 'ja' ? '無料返却' : 'Free Returns'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm">
                  {locale === 'ja' ? '正品保証' : 'Genuine Product'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="specs">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="specs">
                {locale === 'ja' ? '仕様' : 'Specifications'}
              </TabsTrigger>
              <TabsTrigger value="features">
                {locale === 'ja' ? '機能' : 'Features'}
              </TabsTrigger>
              <TabsTrigger value="reviews">
                {locale === 'ja' ? 'レビュー' : 'Reviews'} ({product.reviewCount})
              </TabsTrigger>
              <TabsTrigger value="faq">FAQ</TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">
                          {key === 'display'
                            ? locale === 'ja'
                              ? 'ディスプレイ'
                              : 'Display'
                            : key === 'chip'
                            ? locale === 'ja'
                              ? 'チップ'
                              : 'Chip'
                            : key === 'storage'
                            ? locale === 'ja'
                              ? 'ストレージ'
                              : 'Storage'
                            : key === 'camera'
                            ? locale === 'ja'
                              ? 'カメラ'
                              : 'Camera'
                            : key === 'battery'
                            ? locale === 'ja'
                              ? 'バッテリー'
                              : 'Battery'
                            : key === '5g'
                            ? '5G'
                            : key === 'charging'
                            ? locale === 'ja'
                              ? '充電'
                              : 'Charging'
                            : key === 'waterproof'
                            ? locale === 'ja'
                              ? '防水防尘'
                              : 'Water Resistance'
                            : key}
                        </span>
                        <span className="font-medium">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="features" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {product.reviews.map((review) => (
                      <div key={review.id} className="border-b pb-6 last:border-0">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-medium">
                              {review.user.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium">{review.user}</p>
                              <p className="text-xs text-muted-foreground">{review.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? 'text-warning fill-warning' : 'text-muted'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="font-medium mb-2">{review.title}</p>
                        <p className="text-muted-foreground">{review.content}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="faq" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      {
                        q: locale === 'ja' ? '配送はどこまで可能ですか？' : 'Where do you deliver?',
                        a: locale === 'ja'
                          ? '日本国内全国に対応しています。'
                          : 'We deliver throughout Japan.',
                      },
                      {
                        q: locale === 'ja' ? '返却はどこで行うことができますか？' : 'Where can I return?',
                        a: locale === 'ja'
                          ? '近くのコンビニ、またはが集配業者が回収に伺います。'
                          : 'Nearest convenience store or pick-up by our courier.',
                      },
                      {
                        q: locale === 'ja' ? '故障した場合はどうなりますか？' : 'What if it gets damaged?',
                        a: locale === 'ja'
                          ? '保険に加入していれば、免責金額のみで修理・交換いたします。'
                          : 'With insurance, repair/replacement is covered with deductible.',
                      },
                    ].map((item, index) => (
                      <div key={index} className="border-b pb-4 last:border-0">
                        <p className="font-medium mb-2">Q: {item.q}</p>
                        <p className="text-muted-foreground">A: {item.a}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}