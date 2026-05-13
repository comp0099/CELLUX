import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const category = searchParams.get('category')
    const brand = searchParams.get('brand')
    const search = searchParams.get('search')
    const sortBy = searchParams.get('sortBy') || 'popular'
    const isFeatured = searchParams.get('featured')

    const where: any = {
      status: 'AVAILABLE',
      availableStock: { gt: 0 },
    }

    if (category) {
      where.category = { slug: category }
    }

    if (brand) {
      where.brand = { equals: brand, mode: 'insensitive' }
    }

    if (search) {
      where.OR = [
        { nameJa: { contains: search, mode: 'insensitive' } },
        { nameEn: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (isFeatured === 'true') {
      where.isFeatured = true
    }

    let orderBy: any = { rentalCount: 'desc' }
    switch (sortBy) {
      case 'newest':
        orderBy = { createdAt: 'desc' }
        break
      case 'price_asc':
        orderBy = { priceDaily: 'asc' }
        break
      case 'price_desc':
        orderBy = { priceDaily: 'desc' }
        break
      case 'rating':
        orderBy = { rating: 'desc' }
        break
      default:
        orderBy = { rentalCount: 'desc' }
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: true,
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: {
        items: products,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      slug,
      nameJa,
      nameEn,
      descriptionJa,
      descriptionEn,
      brand,
      model,
      categoryId,
      images,
      thumbnail,
      priceDaily,
      priceWeekly,
      priceMonthly,
      deposit,
      stock,
      specs,
      features,
      tags,
      isFeatured,
      isNew,
    } = body

    const product = await prisma.product.create({
      data: {
        slug,
        nameJa,
        nameEn,
        descriptionJa,
        descriptionEn,
        brand,
        model,
        categoryId,
        images,
        thumbnail,
        priceDaily,
        priceWeekly,
        priceMonthly,
        deposit,
        stock,
        availableStock: stock,
        specs: specs || {},
        features: features || [],
        tags: tags || [],
        isFeatured: isFeatured || false,
        isNew: isNew || false,
        status: 'AVAILABLE',
      },
    })

    return NextResponse.json({ success: true, data: product }, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    )
  }
}