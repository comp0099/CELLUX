# RentTech - Deployment Guide

## Prerequisites

- Node.js 18+
- PostgreSQL database
- Docker (optional)

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-repo/renttech.git
   cd renttech
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database and API keys
   ```

4. **Set up database**
   ```bash
   # Generate Prisma client
   npm run db:generate

   # Push schema to database
   npm run db:push

   # Seed with sample data
   npm run db:seed
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## Docker Deployment

### Using Docker Compose

1. **Start all services**
   ```bash
   docker-compose up -d
   ```

2. **View logs**
   ```bash
   docker-compose logs -f app
   ```

3. **Stop services**
   ```bash
   docker-compose down
   ```

### Manual Docker Build

1. **Build image**
   ```bash
   docker build -t renttech:latest .
   ```

2. **Run container**
   ```bash
   docker run -p 3000:3000 --env-file .env renttech:latest
   ```

## Vercel Deployment

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set environment variables in Vercel dashboard**
   - DATABASE_URL
   - NEXTAUTH_SECRET
   - NEXTAUTH_URL
   - GOOGLE_CLIENT_ID
   - GOOGLE_CLIENT_SECRET
   - STRIPE_SECRET_KEY

## Railway Deployment

1. **Install Railway CLI**
   ```bash
   npm i -g @railway/cli
   ```

2. **Login**
   ```bash
   railway login
   ```

3. **Create project**
   ```bash
   railway init
   ```

4. **Add PostgreSQL**
   ```bash
   railway add postgresql
   ```

5. **Deploy**
   ```bash
   railway up
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| DATABASE_URL | PostgreSQL connection string | Yes |
| NEXTAUTH_SECRET | Secret for NextAuth.js | Yes |
| NEXTAUTH_URL | App URL (e.g., https://app.com) | Yes |
| GOOGLE_CLIENT_ID | Google OAuth client ID | No |
| GOOGLE_CLIENT_SECRET | Google OAuth client secret | No |
| STRIPE_SECRET_KEY | Stripe secret key | No |
| STRIPE_WEBHOOK_SECRET | Stripe webhook secret | No |

## Database Schema

The application uses Prisma ORM with PostgreSQL. The schema includes:

- Users (with roles: USER, CORPORATE, ADMIN)
- Products (with rental pricing)
- Categories
- Orders & Order Items
- Rentals
- Payments
- Addresses
- Reviews
- Wishlists
- Coupons
- Corporate Accounts
- Blog Posts

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - List products (with filters)
- `POST /api/products` - Create product (admin)

### Categories
- `GET /api/categories` - List categories

### Orders
- `GET /api/orders` - List user orders
- `POST /api/orders` - Create order

## Japanese Localization

The app supports Japanese (ja) and English (en) with:
- Server-side rendering with next-intl
- Japanese fonts (Noto Sans JP)
- Japanese address format support
- Japanese date/currency formatting