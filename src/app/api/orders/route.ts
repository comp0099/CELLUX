import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import prisma from '@/lib/db'
import { getCurrentUser } from '@/lib/auth'
import { addDays } from '@/lib/utils'

const createOrderSchema = z.object({
  items: z.array(
    z.object({
      productId: z.string(),
      rentalPlan: z.enum(['DAILY', 'WEEKLY', 'MONTHLY']),
      startDate: z.string(),
      endDate: z.string(),
      quantity: z.number().min(1),
    })
  ),
  deliveryAddressId: z.string(),
  deliveryDate: z.string(),
  deliveryTimeSlot: z.string().optional(),
  paymentMethod: z.enum([
    'CREDIT_CARD',
    'DEBIT_CARD',
    'PAYPAY',
    'APPLE_PAY',
    'GOOGLE_PAY',
    'BANK_TRANSFER',
    'CORPORATE_INVOICE',
  ]),
  couponCode: z.string().optional(),
  insurance: z.boolean().default(false),
  notes: z.string().optional(),
})

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `RT-${timestamp}-${random}`
}

function calculateRentalDays(startDate: string, endDate: string): number {
  const start = new Date(startDate)
  const end = new Date(endDate)
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
}

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const where: any = { userId: user.userId }
    if (status) {
      where.status = status
    }

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: {
            include: {
              product: true,
            },
          },
          user: {
            select: { id: true, name: true, email: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.order.count({ where }),
    ])

    return NextResponse.json({
      success: true,
      data: {
        items: orders,
        total,
        page,
        pageSize: limit,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createOrderSchema.parse(body)

    const address = await prisma.address.findFirst({
      where: { id: validatedData.deliveryAddressId, userId: user.userId },
    })

    if (!address) {
      return NextResponse.json(
        { success: false, error: 'Invalid delivery address' },
        { status: 400 }
      )
    }

    const productIds = validatedData.items.map((item) => item.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, status: 'AVAILABLE' },
    })

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { success: false, error: 'Some products are not available' },
        { status: 400 }
      )
    }

    let subtotal = 0
    const orderItems = validatedData.items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!
      const days = calculateRentalDays(item.startDate, item.endDate)
      let pricePerDay = product.priceDaily

      if (item.rentalPlan === 'WEEKLY') {
        pricePerDay = Math.floor(product.priceWeekly / 7)
      } else if (item.rentalPlan === 'MONTHLY') {
        pricePerDay = Math.floor(product.priceMonthly / 30)
      }

      const itemTotal = pricePerDay * days * item.quantity
      subtotal += itemTotal

      return {
        productId: item.productId,
        product,
        rentalPlan: item.rentalPlan,
        startDate: new Date(item.startDate),
        endDate: new Date(item.endDate),
        quantity: item.quantity,
        price: itemTotal,
      }
    })

    const insurance = validatedData.insurance ? Math.floor(subtotal * 0.05) : 0
    const deliveryFee = subtotal > 10000 ? 0 : 980
    const tax = Math.floor((subtotal + insurance + deliveryFee) * 0.1)
    const total = subtotal + insurance + deliveryFee + tax

    let discount = 0
    if (validatedData.couponCode) {
      const coupon = await prisma.coupon.findUnique({
        where: { code: validatedData.couponCode },
      })

      if (coupon && coupon.isActive && coupon.validFrom <= new Date() && coupon.validUntil >= new Date()) {
        if (coupon.type === 'PERCENTAGE') {
          discount = Math.floor(subtotal * (coupon.value / 100))
        } else {
          discount = coupon.value
        }
      }
    }

    const finalTotal = total - discount

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: user.userId,
        status: 'PENDING',
        subtotal,
        tax,
        insurance,
        deliveryFee,
        discount,
        total: finalTotal,
        deliveryAddress: `${address.postalCode} ${address.prefecture} ${address.city} ${address.town || ''} ${address.building || ''}`,
        deliveryPhone: address.phone,
        deliveryDate: new Date(validatedData.deliveryDate),
        deliveryTimeSlot: validatedData.deliveryTimeSlot,
        couponId: validatedData.couponCode ? undefined : undefined,
        notes: validatedData.notes,
        items: {
          create: orderItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            rentalPlan: item.rentalPlan,
            startDate: item.startDate,
            endDate: item.endDate,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    })

    return NextResponse.json({ success: true, data: order }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.errors },
        { status: 400 }
      )
    }
    console.error('Error creating order:', error)
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 500 })
  }
}