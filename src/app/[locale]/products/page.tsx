'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Filter, Grid, List, Star, Heart, ShoppingCart, ArrowUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { formatCurrency } from '@/lib/utils'

interface Product {
  id: string
  slug: string
  nameJa: string
  nameEn: string
  brand: string
  thumbnail: string
  priceDaily: number
  priceWeekly: number
  priceMonthly: number
  rating: number
  reviewCount: number
  availableStock: number
  status: string
}

const categories = [
  { value: 'all', labelJa: 'すべて', labelEn: 'All' },
  { value: 'iphone', labelJa: 'iPhone', labelEn: 'iPhone' },
  { value: 'macbook', labelJa: 'MacBook', labelEn: 'MacBook' },
  { value: 'ipad', labelJa: 'iPad', labelEn: 'iPad' },
  { value: 'watch', labelJa: 'Apple Watch', labelEn: 'Apple Watch' },
  { value: 'windows', labelJa: 'Windows PC', labelEn: 'Windows PC' },
  { value: 'gaming', labelJa: 'ゲーミング', labelEn: 'Gaming' },
]

const brands = ['Apple', 'Samsung', 'Sony', 'Dell', 'HP', 'Lenovo', 'Microsoft']

export default function ProductsPage({
  params: Promise<{ locale: string }>
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = require('next/navigation').useParams()
  const t = useTranslations('products')
  const searchParams = useSearchParams()

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('popular')

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory, selectedBrands, sortBy])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCategory !== 'all') params.set('category', selectedCategory)
      if (selectedBrands.length > 0) params.set('brand', selectedBrands.join(','))
      params.set('sortBy', sortBy)
      params.set('limit', '12')

      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()

      if (data.success) {
        setProducts(data.data.items)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    )
  }

  const mockProducts: Product[] = [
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
      status: 'AVAILABLE',
    },
    {
      id: '2',
      slug: 'macbook-pro-16',
      nameJa: 'MacBook Pro 16inch M3 Pro',
      nameEn: 'MacBook Pro 16inch M3 Pro',
      brand: 'Apple',
      thumbnail: '/images/products/macbook-pro.jpg',
      priceDaily: 5000,
      priceWeekly: 30000,
      priceMonthly: 95000,
      rating: 4.9,
      reviewCount: 156,
      availableStock: 5,
      status: 'AVAILABLE',
    },
    {
      id: '3',
      slug: 'ipad-pro-12.9',
      nameJa: 'iPad Pro 12.9inch M2',
      nameEn: 'iPad Pro 12.9inch M2',
      brand: 'Apple',
      thumbnail: '/images/products/ipad-pro.jpg',
      priceDaily: 2500,
      priceWeekly: 15000,
      priceMonthly: 45000,
      rating: 4.7,
      reviewCount: 89,
      availableStock: 8,
      status: 'AVAILABLE',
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
      status: 'AVAILABLE',
    },
    {
      id: '5',
      slug: 'galaxy-s24-ultra',
      nameJa: 'Galaxy S24 Ultra',
      nameEn: 'Galaxy S24 Ultra',
      brand: 'Samsung',
      thumbnail: '/images/products/galaxy-s24.jpg',
      priceDaily: 3000,
      priceWeekly: 18000,
      priceMonthly: 55000,
      rating: 4.5,
      reviewCount: 123,
      availableStock: 7,
      status: 'AVAILABLE',
    },
    {
      id: '6',
      slug: 'surface-laptop-6',
      nameJa: 'Surface Laptop 6',
      nameEn: 'Surface Laptop 6',
      brand: 'Microsoft',
      thumbnail: '/images/products/surface.jpg',
      priceDaily: 4000,
      priceWeekly: 24000,
      priceMonthly: 75000,
      rating: 4.4,
      reviewCount: 45,
      availableStock: 4,
      status: 'AVAILABLE',
    },
  ]

  const displayProducts = products.length > 0 ? products : mockProducts

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-white">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold">{locale === 'ja' ? '製品一覧' : 'Products'}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {displayProducts.length} {locale === 'ja' ? '件の結果' : 'results found'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-24 space-y-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold mb-3">{t('filter.category')}</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category.value
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-secondary'
                      }`}
                    >
                      {locale === 'ja' ? category.labelJa : category.labelEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h3 className="font-semibold mb-3">{t('filter.brand')}</h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <div key={brand} className="flex items-center gap-2">
                      <Checkbox
                        id={brand}
                        checked={selectedBrands.includes(brand)}
                        onCheckedChange={() => toggleBrand(brand)}
                      />
                      <Label htmlFor={brand} className="text-sm cursor-pointer">
                        {brand}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <Filter className="h-4 w-4 mr-2" />
                {locale === 'ja' ? 'フィルター' : 'Filters'}
              </Button>

              <div className="flex items-center gap-4 ml-auto">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">
                      {t('filter.sortOptions.popular')}
                    </SelectItem>
                    <SelectItem value="newest">
                      {t('filter.sortOptions.newest')}
                    </SelectItem>
                    <SelectItem value="price_asc">
                      {t('filter.sortOptions.priceLow')}
                    </SelectItem>
                    <SelectItem value="price_desc">
                      {t('filter.sortOptions.priceHigh')}
                    </SelectItem>
                    <SelectItem value="rating">
                      {t('filter.sortOptions.rating')}
                    </SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="icon"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="icon"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  viewMode === 'grid'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1'
                }`}
              >
                {displayProducts.map((product) => (
                  <Card key={product.id} className="group overflow-hidden">
                    <Link href={`/${locale}/products/${product.slug}`}>
                      <div className="relative aspect-square overflow-hidden bg-secondary">
                        <div className="flex h-full items-center justify-center text-6xl">
                          📱
                        </div>
                        {product.status === 'AVAILABLE' && (
                          <Badge
                            variant="success"
                            className="absolute left-3 top-3"
                          >
                            {product.availableStock <= 3
                              ? t('availability.limited')
                              : t('availability.available')}
                          </Badge>
                        )}
                      </div>
                    </Link>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                          <Link href={`/${locale}/products/${product.slug}`}>
                            <h3 className="font-semibold hover:text-primary transition-colors">
                              {locale === 'ja' ? product.nameJa : product.nameEn}
                            </h3>
                          </Link>
                        </div>
                        <button className="text-muted-foreground hover:text-destructive">
                          <Heart className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-1">
                        <Star className="h-4 w-4 text-warning fill-warning" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({product.reviewCount})
                        </span>
                      </div>

                      <div className="mt-3 flex items-baseline gap-1">
                        <span className="text-lg font-bold text-primary">
                          {formatCurrency(product.priceDaily)}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {t('rental.perDay')}
                        </span>
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Button size="sm" className="flex-1">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          {t('actions.addToCart')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}