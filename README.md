# RentTech - Premium Electronics Rental Marketplace

A modern, fully responsive bilingual (Japanese/English) electronics rental platform built with Next.js, TypeScript, PostgreSQL, and Tailwind CSS.

## Features

- **Bilingual Support**: Japanese-first design with full English localization
- **Product Catalog**: Browse and filter devices (iPhone, MacBook, iPad, etc.)
- **Flexible Rental Plans**: Daily, weekly, and monthly pricing options
- **User Dashboard**: Track rentals, orders, and manage account
- **Admin Panel**: Product management, orders, and analytics
- **Payment Integration**: Stripe, PayPay support
- **Corporate Accounts**: Bulk rental, invoice billing

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with JWT
- **i18n**: next-intl for internationalization

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed sample data
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file with:

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/renttech
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

## Project Structure

```
renttech/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── [locale]/        # Locale-based routes
│   │   ├── api/             # API routes
│   │   ├── admin/           # Admin panel
│   │   ├── dashboard/       # User dashboard
│   │   └── auth/            # Authentication pages
│   ├── components/          # React components
│   │   ├── ui/              # shadcn/ui components
│   │   └── layouts/         # Layout components
│   ├── lib/                 # Utilities and config
│   ├── types/              # TypeScript types
│   └── i18n/               # Internationalization
├── prisma/                 # Database schema
├── public/                 # Static assets
└── scripts/                # Utility scripts
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with sample data

## Deployment

### Docker

```bash
docker-compose up -d
```

### Vercel

```bash
vercel deploy
```

## License

MIT