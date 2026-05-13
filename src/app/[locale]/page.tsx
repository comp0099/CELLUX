import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, Clock, Headphones, Award, Star, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency } from '@/lib/utils'

// Mock data - in production this would come from the database
const featuredProducts = [
  {
    id: '1',
    slug: 'iphone-15-pro-max',
    nameJa: 'iPhone 15 Pro Max',
    nameEn: 'iPhone 15 Pro Max',
    brand: 'Apple',
    thumbnail: '/images/products/iphone-15-pro.jpg',
    priceDaily: 3500,
    priceWeekly: 21000,
    priceMonthly: 65000,
    rating: 4.8,
    reviewCount: 234,
    availableStock: 10,
    status: 'AVAILABLE' as const,
  },
  {
    id: '2',
    slug: 'macbook-pro-16',
    nameJa: 'MacBook Pro 16inch',
    nameEn: 'MacBook Pro 16inch',
    brand: 'Apple',
    thumbnail: '/images/products/macbook-pro.jpg',
    priceDaily: 5000,
    priceWeekly: 30000,
    priceMonthly: 95000,
    rating: 4.9,
    reviewCount: 156,
    availableStock: 5,
    status: 'AVAILABLE' as const,
  },
  {
    id: '3',
    slug: 'ipad-pro-12.9',
    nameJa: 'iPad Pro 12.9inch',
    nameEn: 'iPad Pro 12.9inch',
    brand: 'Apple',
    thumbnail: '/images/products/ipad-pro.jpg',
    priceDaily: 2500,
    priceWeekly: 15000,
    priceMonthly: 45000,
    rating: 4.7,
    reviewCount: 89,
    availableStock: 8,
    status: 'AVAILABLE' as const,
  },
  {
    id: '4',
    slug: 'apple-watch-ultra-2',
    nameJa: 'Apple Watch Ultra 2',
    nameEn: 'Apple Watch Ultra 2',
    brand: 'Apple',
    thumbnail: '/images/products/apple-watch.jpg',
    priceDaily: 1500,
    priceWeekly: 9000,
    priceMonthly: 28000,
    rating: 4.6,
    reviewCount: 67,
    availableStock: 12,
    status: 'AVAILABLE' as const,
  },
]

const categories = [
  { slug: 'iphone', nameJa: 'iPhone', nameEn: 'iPhone', icon: '📱', count: 12 },
  { slug: 'macbook', nameJa: 'MacBook', nameEn: 'MacBook', icon: '💻', count: 8 },
  { slug: 'ipad', nameJa: 'iPad', nameEn: 'iPad', icon: '📲', count: 6 },
  { slug: 'watch', nameJa: 'Apple Watch', nameEn: 'Apple Watch', icon: '⌚', count: 5 },
  { slug: 'windows', nameJa: 'Windows PC', nameEn: 'Windows PC', icon: '🖥️', count: 10 },
  { slug: 'gaming', nameJa: 'ゲーミング', nameEn: 'Gaming', icon: '🎮', count: 7 },
  { slug: 'tablet', nameJa: 'Androidタブレット', nameEn: 'Android Tablet', icon: '📟', count: 4 },
  { slug: 'accessories', nameJa: 'アクセサリー', nameEn: 'Accessories', icon: '🎧', count: 15 },
]

const subscriptionPlans = [
  {
    name: 'Free',
    nameJa: '無料プラン',
    nameEn: 'Free Plan',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      '1 Device Rental',
      'Standard Support',
      'Basic Insurance',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Standard',
    nameJa: 'スタンダード',
    nameEn: 'Standard',
    monthlyPrice: 4990,
    yearlyPrice: 49900,
    features: [
      '3 Devices',
      'Priority Support',
      'Full Insurance',
      'Free Upgrades',
      'Monthly Swap',
    ],
    cta: 'Subscribe',
    popular: true,
  },
  {
    name: 'Premium',
    nameJa: 'プレミアム',
    nameEn: 'Premium',
    monthlyPrice: 9990,
    yearlyPrice: 99900,
    features: [
      'Unlimited Devices',
      '24/7 Support',
      'Premium Insurance',
      'Instant Upgrades',
      'Unlimited Swaps',
      'Exclusive Access',
    ],
    cta: 'Go Premium',
    popular: false,
  },
]

const testimonials = [
  {
    name: '田中 健太',
    nameEn: 'Tanaka Ken',
    avatar: '/images/avatars/user1.jpg',
    rating: 5,
    contentJa: '旅行中に最新iPhoneを借りられてとても便利でした。返却もスムーズで下次からも利用したいです。',
    contentEn: 'Rented the latest iPhone during my trip. Very convenient and the return process was smooth.',
    location: 'Tokyo',
  },
  {
    name: '佐藤 美咲',
    nameEn: 'Sato Misaki',
    avatar: '/images/avatars/user2.jpg',
    rating: 5,
    contentJa: 'ビジネス出張時にMacBookを借りました。急な依頼にも対応素早く助かりました。',
    contentEn: 'Borrowed a MacBook for a business trip. They responded quickly to my urgent request.',
    location: 'Osaka',
  },
  {
    name: '鈴木 一郎',
    nameEn: 'Suzuki Ichiro',
    avatar: '/images/avatars/user3.jpg',
    rating: 4,
    contentJa: 'イベントの度に機材を借りています。品質も高く、价格も手頃でリピート回购しています。',
    contentEn: 'I rent equipment for events regularly. High quality and affordable prices.',
    location: 'Nagoya',
  },
]

export default async function HomePage({
  params: Promise<{ locale: string }>
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              {t('hero.title')}{' '}
              <span className="text-primary">{t('hero.titleHighlight')}</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
              {locale === 'ja' ? (
                <>iPhone、MacBook、iPadなど、<br />最新デバイスを必要な期間だけバーチャル所有</>
              ) : (
                <>{t('hero.subtitle')}</>
              )}
            </p>
            <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
              <Button size="xl" className="w-full">
                {t('hero.cta')}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="xl" variant="outline" className="w-full">
                {t('common.learnMore')}
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              <Star className="mr-1 inline h-4 w-4 text-warning" />
              {t('hero.trust')}
            </p>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute -right-40 -bottom-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">{t('home.featuredProducts')}</h2>
              <p className="mt-2 text-muted-foreground">
                {locale === 'ja' ? '今月の人気製品' : 'Popular this month'}
              </p>
            </div>
            <Button variant="ghost" asChild>
              <Link href={`/${locale}/products`}>
                {t('common.viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-8 w-full justify-start overflow-x-auto">
              <TabsTrigger value="all">{locale === 'ja' ? 'すべて' : 'All'}</TabsTrigger>
              <TabsTrigger value="iphone">iPhone</TabsTrigger>
              <TabsTrigger value="macbook">MacBook</TabsTrigger>
              <TabsTrigger value="ipad">iPad</TabsTrigger>
              <TabsTrigger value="watch">Watch</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <Link key={product.id} href={`/${locale}/products/${product.slug}`}>
                    <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                      <div className="relative aspect-square overflow-hidden bg-secondary">
                        <div className="flex h-full items-center justify-center text-6xl">
                          📱
                        </div>
                        {product.status === 'AVAILABLE' && (
                          <Badge variant="success" className="absolute left-3 top-3">
                            {t('products.availability.available')}
                          </Badge>
                        )}
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold group-hover:text-primary transition-colors">
                          {locale === 'ja' ? product.nameJa : product.nameEn}
                        </h3>
                        <p className="text-sm text-muted-foreground">{product.brand}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <Star className="h-4 w-4 text-warning fill-warning" />
                          <span className="text-sm font-medium">{product.rating}</span>
                          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                        </div>
                        <div className="mt-4 flex items-baseline gap-2">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(product.priceDaily)}
                          </span>
                          <span className="text-sm text-muted-foreground">{t('products.rental.perDay')}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">{t('home.categories')}</h2>
            <p className="mt-2 text-muted-foreground">
              {locale === 'ja' ? 'カテゴリーから選ぶ' : 'Browse by category'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-8">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/${locale}/products?category=${category.slug}`}
                className="group flex flex-col items-center justify-center rounded-xl border bg-card p-4 text-center transition-all hover:border-primary hover:shadow-md"
              >
                <span className="mb-2 text-3xl">{category.icon}</span>
                <span className="text-sm font-medium">
                  {locale === 'ja' ? category.nameJa : category.nameEn}
                </span>
                <span className="text-xs text-muted-foreground">
                  {category.count} {locale === 'ja' ? '製品' : 'items'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">{t('home.howItWorks')}</h2>
            <p className="mt-2 text-muted-foreground">
              {locale === 'ja' ? '4つのステップで利用開始' : 'Get started in 4 simple steps'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              {
                step: '01',
                title: locale === 'ja' ? '製品を選択' : 'Choose a Device',
                desc: locale === 'ja'
                  ? '食べたい製品、カテゴリーから選択'
                  : 'Select from our wide range of premium devices',
              },
              {
                step: '02',
                title: locale === 'ja' ? '期間を選択' : 'Pick Your Duration',
                desc: locale === 'ja'
                  ? '日割りで自由に設定'
                  : 'Daily, weekly, or monthly - you decide',
              },
              {
                step: '03',
                title: locale === 'ja' ? '配送・回収' : 'Delivery & Pickup',
                desc: locale === 'ja'
                  ? '最短即日で全国配送'
                  : 'Same-day delivery available nationwide',
              },
              {
                step: '04',
                title: locale === 'ja' ? '返却・アップグレード' : 'Return or Upgrade',
                desc: locale === 'ja'
                  ? '新しいモデルへ乗り換え可能'
                  : 'Switch to the latest model anytime',
              },
            ].map((item, index) => (
              <div key={index} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary text-2xl font-bold text-primary">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {index < 3 && (
                  <ArrowRight className="absolute top-8 hidden -right-4 md:block h-5 w-5 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold">{t('home.trustBadges.title')}</h2>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Shield, label: t('home.trustBadges.secure') },
              { icon: Award, label: t('home.trustBadges.insurance') },
              { icon: Headphones, label: t('home.trustBadges.support') },
              { icon: Clock, label: t('home.trustBadges.warranty') },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <item.icon className="mb-3 h-10 w-10" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">{t('home.subscription.title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('home.subscription.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {subscriptionPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${plan.popular ? 'border-primary shadow-lg ring-1 ring-primary' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {t('home.subscription.popular')}
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle>{locale === 'ja' ? plan.nameJa : plan.nameEn}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">¥{plan.monthlyPrice.toLocaleString()}</span>
                    <span className="text-muted-foreground">/{t('home.subscription.monthly')}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-6 w-full" variant={plan.popular ? 'default' : 'outline'}>
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">
              {locale === 'ja' ? 'お客様の声' : 'What Our Customers Say'}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < testimonial.rating ? 'text-warning fill-warning' : 'text-muted'}`}
                      />
                    ))}
                  </div>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {locale === 'ja' ? testimonial.contentJa : testimonial.contentEn}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="flex-1 bg-primary p-8 md:p-12 text-primary-foreground">
                <h2 className="text-3xl font-bold mb-4">{t('home.cta.title')}</h2>
                <p className="mb-6 opacity-90">{t('home.cta.subtitle')}</p>
                <Button variant="secondary" size="lg">
                  {t('home.cta.button')}
                </Button>
              </div>
              <div className="flex-1 bg-secondary p-8 md:p-12">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: locale === 'ja' ? '法人価格' : 'Corporate Pricing', value: '〜30% OFF' },
                    { label: locale === 'ja' ? '請求書払い' : 'Invoice Billing', value: 'OK' },
                    { label: locale === 'ja' ? '大量導入' : 'Bulk Orders', value: '100台〜' },
                    { label: locale === 'ja' ? '最短発送' : 'Fast Delivery', value: '翌日' },
                  ].map((item, index) => (
                    <div key={index}>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="text-lg font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: t('home.stats.users'), value: '100,000+' },
              { label: t('home.stats.devices'), value: '50+' },
              { label: t('home.stats.rentals'), value: '500,000+' },
              { label: t('home.stats.rating'), value: '4.9' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}