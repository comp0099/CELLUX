import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Create Categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'iphone' },
      update: {},
      create: {
        slug: 'iphone',
        nameJa: 'iPhone',
        nameEn: 'iPhone',
        description: 'Apple iPhone smartphones',
        icon: '📱',
        sortOrder: 1,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'macbook' },
      update: {},
      create: {
        slug: 'macbook',
        nameJa: 'MacBook',
        nameEn: 'MacBook',
        description: 'Apple MacBook laptops',
        icon: '💻',
        sortOrder: 2,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'ipad' },
      update: {},
      create: {
        slug: 'ipad',
        nameJa: 'iPad',
        nameEn: 'iPad',
        description: 'Apple iPad tablets',
        icon: '📲',
        sortOrder: 3,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'watch' },
      update: {},
      create: {
        slug: 'watch',
        nameJa: 'Apple Watch',
        nameEn: 'Apple Watch',
        description: 'Apple Watch smartwatches',
        icon: '⌚',
        sortOrder: 4,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'windows' },
      update: {},
      create: {
        slug: 'windows',
        nameJa: 'Windows PC',
        nameEn: 'Windows PC',
        description: 'Windows laptops and computers',
        icon: '🖥️',
        sortOrder: 5,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'gaming' },
      update: {},
      create: {
        slug: 'gaming',
        nameJa: 'ゲーミング',
        nameEn: 'Gaming',
        description: 'Gaming laptops and consoles',
        icon: '🎮',
        sortOrder: 6,
      },
    }),
    prisma.category.upsert({
      where: { slug: 'accessories' },
      update: {},
      create: {
        slug: 'accessories',
        nameJa: 'アクセサリー',
        nameEn: 'Accessories',
        description: 'Device accessories',
        icon: '🎧',
        sortOrder: 7,
      },
    }),
  ])

  const iphoneCategory = categories[0]
  const macbookCategory = categories[1]
  const ipadCategory = categories[2]
  const watchCategory = categories[3]

  // Create Products
  const products = [
    {
      slug: 'iphone-15-pro-max',
      nameJa: 'iPhone 15 Pro Max',
      nameEn: 'iPhone 15 Pro Max',
      descriptionJa: '最新のiPhone 15 Pro Max。Titaniumデザイン、A17 Proチップ搭載。',
      descriptionEn: 'The latest iPhone 15 Pro Max. Titanium design with A17 Pro chip.',
      brand: 'Apple',
      model: 'iPhone 15 Pro Max',
      categoryId: iphoneCategory.id,
      images: ['/images/products/iphone-15-pro.jpg'],
      priceDaily: 3500,
      priceWeekly: 21000,
      priceMonthly: 65000,
      deposit: 50000,
      stock: 20,
      availableStock: 15,
      specs: {
        display: '6.7-inch Super Retina XDR',
        chip: 'A17 Pro',
        storage: '256GB',
        camera: '48MP Main',
        battery: 'All-day battery',
      },
      features: ['5G対応', 'Face ID', 'MagSafe', '防水'],
      tags: ['iphone', 'apple', 'pro', 'max'],
      isFeatured: true,
      isNew: true,
      rating: 4.8,
      reviewCount: 234,
    },
    {
      slug: 'iphone-15-pro',
      nameJa: 'iPhone 15 Pro',
      nameEn: 'iPhone 15 Pro',
      descriptionJa: 'iPhone 15 Pro。Titaniumデザイン、A17 Proチップ搭載。',
      descriptionEn: 'iPhone 15 Pro. Titanium design with A17 Pro chip.',
      brand: 'Apple',
      model: 'iPhone 15 Pro',
      categoryId: iphoneCategory.id,
      images: ['/images/products/iphone-15-pro.jpg'],
      priceDaily: 2800,
      priceWeekly: 16800,
      priceMonthly: 52000,
      deposit: 40000,
      stock: 25,
      availableStock: 20,
      specs: {
        display: '6.1-inch Super Retina XDR',
        chip: 'A17 Pro',
        storage: '128GB',
        camera: '48MP Main',
        battery: 'All-day battery',
      },
      features: ['5G対応', 'Face ID', 'MagSafe', '防水'],
      tags: ['iphone', 'apple', 'pro'],
      isFeatured: true,
      isNew: true,
      rating: 4.7,
      reviewCount: 189,
    },
    {
      slug: 'macbook-pro-16-m3',
      nameJa: 'MacBook Pro 16inch M3 Pro',
      nameEn: 'MacBook Pro 16inch M3 Pro',
      descriptionJa: 'プロ向けの最強のノートパソコン。M3 Proチップ搭載。',
      descriptionEn: 'The most powerful notebook for professionals. M3 Pro chip.',
      brand: 'Apple',
      model: 'MacBook Pro 16-inch',
      categoryId: macbookCategory.id,
      images: ['/images/products/macbook-pro.jpg'],
      priceDaily: 5000,
      priceWeekly: 30000,
      priceMonthly: 95000,
      deposit: 150000,
      stock: 10,
      availableStock: 5,
      specs: {
        display: '16.2-inch Liquid Retina XDR',
        chip: 'M3 Pro',
        memory: '18GB',
        storage: '512GB SSD',
        battery: 'Up to 22 hours',
      },
      features: ['Touch ID', 'MagSafe', 'ProMotion', 'Dolby Atmos'],
      tags: ['macbook', 'apple', 'pro', 'm3'],
      isFeatured: true,
      isNew: true,
      rating: 4.9,
      reviewCount: 156,
    },
    {
      slug: 'macbook-air-15-m3',
      nameJa: 'MacBook Air 15inch M3',
      nameEn: 'MacBook Air 15inch M3',
      descriptionJa: '薄く軽いモバイルノート。M3チップ搭載。',
      descriptionEn: 'Thin and light mobile notebook. M3 chip.',
      brand: 'Apple',
      model: 'MacBook Air 15-inch',
      categoryId: macbookCategory.id,
      images: ['/images/products/macbook-air.jpg'],
      priceDaily: 3500,
      priceWeekly: 21000,
      priceMonthly: 65000,
      deposit: 100000,
      stock: 15,
      availableStock: 12,
      specs: {
        display: '15.3-inch Liquid Retina',
        chip: 'M3',
        memory: '8GB',
        storage: '256GB SSD',
        battery: 'Up to 18 hours',
      },
      features: ['Touch ID', 'MagSafe', 'FaceTime HD'],
      tags: ['macbook', 'apple', 'air', 'm3'],
      isFeatured: true,
      isNew: true,
      rating: 4.6,
      reviewCount: 98,
    },
    {
      slug: 'ipad-pro-12.9-m4',
      nameJa: 'iPad Pro 12.9inch M4',
      nameEn: 'iPad Pro 12.9inch M4',
      descriptionJa: '史上最も薄いiPad Pro。M4チップ搭載。',
      descriptionEn: 'The thinnest iPad Pro ever. M4 chip.',
      brand: 'Apple',
      model: 'iPad Pro 12.9-inch',
      categoryId: ipadCategory.id,
      images: ['/images/products/ipad-pro.jpg'],
      priceDaily: 2500,
      priceWeekly: 15000,
      priceMonthly: 45000,
      deposit: 80000,
      stock: 12,
      availableStock: 8,
      specs: {
        display: '12.9-inch Liquid Retina XDR',
        chip: 'M4',
        storage: '256GB',
        camera: '12MP Wide',
        battery: 'Up to 10 hours',
      },
      features: ['Face ID', 'Apple Pencil対応', '5G対応'],
      tags: ['ipad', 'apple', 'pro', 'm4'],
      isFeatured: true,
      isNew: true,
      rating: 4.7,
      reviewCount: 89,
    },
    {
      slug: 'ipad-air-11-m2',
      nameJa: 'iPad Air 11inch M2',
      nameEn: 'iPad Air 11inch M2',
      descriptionJa: '万能なiPad Air。M2チップ搭載。',
      descriptionEn: 'Versatile iPad Air. M2 chip.',
      brand: 'Apple',
      model: 'iPad Air 11-inch',
      categoryId: ipadCategory.id,
      images: ['/images/products/ipad-air.jpg'],
      priceDaily: 1800,
      priceWeekly: 10800,
      priceMonthly: 32000,
      deposit: 50000,
      stock: 18,
      availableStock: 14,
      specs: {
        display: '11-inch Liquid Retina',
        chip: 'M2',
        storage: '128GB',
        camera: '12MP Wide',
        battery: 'Up to 10 hours',
      },
      features: ['Touch ID', 'Apple Pencil対応'],
      tags: ['ipad', 'apple', 'air', 'm2'],
      isFeatured: false,
      isNew: true,
      rating: 4.5,
      reviewCount: 67,
    },
    {
      slug: 'apple-watch-ultra-2',
      nameJa: 'Apple Watch Ultra 2',
      nameEn: 'Apple Watch Ultra 2',
      descriptionJa: '最も耐久性の高いApple Watch。',
      descriptionEn: 'The most durable Apple Watch.',
      brand: 'Apple',
      model: 'Apple Watch Ultra 2',
      categoryId: watchCategory.id,
      images: ['/images/products/apple-watch.jpg'],
      priceDaily: 1500,
      priceWeekly: 9000,
      priceMonthly: 28000,
      deposit: 40000,
      stock: 20,
      availableStock: 12,
      specs: {
        display: '49mm Always-On Retina',
        chip: 'S9',
        battery: '36 hours',
        water: '100m',
        gps: 'GPS + Cellular',
      },
      features: ['血中酸素センサー', '心電図', 'Crash Detection', '防水'],
      tags: ['applewatch', 'apple', 'ultra'],
      isFeatured: true,
      isNew: true,
      rating: 4.6,
      reviewCount: 67,
    },
    {
      slug: 'apple-watch-series-9',
      nameJa: 'Apple Watch Series 9',
      nameEn: 'Apple Watch Series 9',
      descriptionJa: '最新のApple Watch Series 9。',
      descriptionEn: 'The latest Apple Watch Series 9.',
      brand: 'Apple',
      model: 'Apple Watch Series 9',
      categoryId: watchCategory.id,
      images: ['/images/products/apple-watch-s9.jpg'],
      priceDaily: 1000,
      priceWeekly: 6000,
      priceMonthly: 18000,
      deposit: 25000,
      stock: 25,
      availableStock: 18,
      specs: {
        display: '45mm Always-On Retina',
        chip: 'S9',
        battery: '18 hours',
        water: '50m',
        gps: 'GPS',
      },
      features: ['血中酸素センサー', '心電図', 'Crash Detection'],
      tags: ['applewatch', 'apple', 'series9'],
      isFeatured: false,
      isNew: true,
      rating: 4.5,
      reviewCount: 123,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    })
  }

  // Create a demo admin user
  const adminPassword = await import('bcryptjs').then((bcrypt) =>
    bcrypt.hash('admin123', 12)
  )

  await prisma.user.upsert({
    where: { email: 'admin@renttech.jp' },
    update: {},
    create: {
      email: 'admin@renttech.jp',
      password: adminPassword,
      name: 'Admin User',
      nameKana: 'アドミン ユーザー',
      role: 'ADMIN',
      membership: 'PREMIUM',
    },
  })

  // Create a demo regular user
  const userPassword = await import('bcryptjs').then((bcrypt) =>
    bcrypt.hash('user123', 12)
  )

  await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: userPassword,
      name: 'Demo User',
      nameKana: 'デモ ユーザー',
      phone: '090-1234-5678',
      role: 'USER',
      membership: 'FREE',
    },
  })

  // Create a demo coupon
  await prisma.coupon.upsert({
    where: { code: 'WELCOME10' },
    update: {},
    create: {
      code: 'WELCOME10',
      nameJa: '新規登録キャンペーン',
      nameEn: 'Welcome Campaign',
      descriptionJa: '新規登録で10%オフ',
      descriptionEn: '10% off for new users',
      type: 'PERCENTAGE',
      value: 10,
      minOrderAmount: 5000,
      validFrom: new Date(),
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      isActive: true,
    },
  })

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })