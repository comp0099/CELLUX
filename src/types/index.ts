export type UserRole = 'USER' | 'CORPORATE' | 'ADMIN' | 'SUPER_ADMIN'
export type MembershipTier = 'FREE' | 'STANDARD' | 'PREMIUM'
export type ProductStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE' | 'ARCHIVED'
export type RentalPlan = 'DAILY' | 'WEEKLY' | 'MONTHLY'
export type RentalStatus = 'PENDING' | 'CONFIRMED' | 'ACTIVE' | 'RETURN_PENDING' | 'RETURNED' | 'CANCELLED' | 'EXPIRED'
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'RETURN_PENDING' | 'RETURNED' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED'
export type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAY' | 'APPLE_PAY' | 'GOOGLE_PAY' | 'BANK_TRANSFER' | 'CORPORATE_INVOICE'
export type PaymentStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'PARTIALLY_REFUNDED'
export type AddressType = 'DELIVERY' | 'BILLING'

export interface User {
  id: string
  email: string
  name: string
  nameKana?: string
  phone?: string
  phoneVerified: boolean
  avatar?: string
  role: UserRole
  membership: MembershipTier
  points: number
  emailVerified?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  slug: string
  nameJa: string
  nameEn: string
  description?: string
  icon?: string
  image?: string
  sortOrder: number
  isActive: boolean
  parentId?: string
  children?: Category[]
}

export interface Product {
  id: string
  slug: string
  nameJa: string
  nameEn: string
  descriptionJa?: string
  descriptionEn?: string
  brand: string
  model?: string
  categoryId: string
  category?: Category
  images: string[]
  thumbnail?: string
  priceDaily: number
  priceWeekly: number
  priceMonthly: number
  deposit: number
  stock: number
  availableStock: number
  status: ProductStatus
  specs: Record<string, string>
  features: string[]
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  rating: number
  reviewCount: number
  rentalCount: number
  createdAt: Date
  updatedAt: Date
}

export interface Rental {
  id: string
  userId: string
  user?: User
  productId: string
  product?: Product
  orderId?: string
  rentalPlan: RentalPlan
  startDate: Date
  endDate: Date
  actualReturnDate?: Date
  status: RentalStatus
  deliveryAddress?: string
  deliveryPhone?: string
  trackingNumber?: string
  returnTracking?: string
  totalAmount: number
  deposit: number
  insuranceFee: number
  deliveryFee: number
  lateFee: number
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  user?: User
  status: OrderStatus
  subtotal: number
  tax: number
  insurance: number
  deliveryFee: number
  discount: number
  total: number
  currency: string
  deliveryAddress?: string
  deliveryPhone?: string
  deliveryDate?: Date
  deliveryTimeSlot?: string
  couponId?: string
  notes?: string
  stripePaymentId?: string
  paypayOrderId?: string
  createdAt: Date
  updatedAt: Date
}

export interface Address {
  id: string
  userId: string
  type: AddressType
  name: string
  nameKana?: string
  postalCode: string
  prefecture: string
  city: string
  town?: string
  building?: string
  phone: string
  isDefault: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Review {
  id: string
  productId: string
  product?: Product
  userId: string
  user?: User
  rating: number
  titleJa?: string
  titleEn?: string
  contentJa?: string
  contentEn?: string
  images: string[]
  helpfulCount: number
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
}

export interface WishlistItem {
  id: string
  userId: string
  productId: string
  product?: Product
  createdAt: Date
}

export interface CartItem {
  productId: string
  product: Product
  rentalPlan: RentalPlan
  startDate: Date
  endDate: Date
  quantity: number
  insurance: boolean
}

export interface CheckoutData {
  items: CartItem[]
  deliveryAddress: Address
  deliveryDate: Date
  deliveryTimeSlot?: string
  paymentMethod: PaymentMethod
  couponCode?: string
  insurance: boolean
  notes?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface ProductFilters {
  category?: string
  brand?: string
  minPrice?: number
  maxPrice?: number
  status?: ProductStatus
  isFeatured?: boolean
  search?: string
  sortBy?: 'popular' | 'newest' | 'price_asc' | 'price_desc' | 'rating'
}

export interface CreateOrderInput {
  items: {
    productId: string
    rentalPlan: RentalPlan
    startDate: string
    endDate: string
    quantity: number
  }[]
  deliveryAddressId: string
  deliveryDate: string
  deliveryTimeSlot?: string
  paymentMethod: PaymentMethod
  couponCode?: string
  insurance: boolean
  notes?: string
}

export interface UpdateOrderStatusInput {
  status: OrderStatus
  trackingNumber?: string
}

export interface CreateProductInput {
  slug: string
  nameJa: string
  nameEn: string
  descriptionJa?: string
  descriptionEn?: string
  brand: string
  model?: string
  categoryId: string
  images: string[]
  thumbnail?: string
  priceDaily: number
  priceWeekly: number
  priceMonthly: number
  deposit: number
  stock: number
  specs?: Record<string, string>
  features?: string[]
  tags?: string[]
  isFeatured?: boolean
  isNew?: boolean
}

export interface UpdateProductInput extends Partial<CreateProductInput> {
  status?: ProductStatus
  availableStock?: number
}