# Deploy on Hostinger

## Option 1: Application Hosting (Recommended for Node.js)

### Step 1: Prepare for Production
```bash
cd renttech
npm run build
```

### Step 2: Upload to Hostinger
1. Login to Hostinger
2. Go to **Hosting** → **Application**
3. Click **Deploy Application**
4. Connect your GitHub repository (comp0099/CELLUX)
5. Select the **main** branch
6. Configure:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18+

### Step 3: Set Environment Variables
In Hostinger dashboard, add these variables:
```
DATABASE_URL=your_postgres_connection_string
NEXTAUTH_SECRET=generate_random_secret_key
NEXTAUTH_URL=https://your-domain.com
```

### Step 4: Add PostgreSQL
1. In Hostinger panel, go to **Databases**
2. Create PostgreSQL database
3. Get connection string

---

## Option 2: VPS Hosting (Full Control)

### Connect to VPS via SSH
```bash
ssh user@your-server-ip
```

### Install Node.js & PM2
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2
```

### Clone & Deploy
```bash
git clone https://github.com/comp0099/CELLUX.git
cd CELLUX
npm install --legacy-peer-deps
npm run build

# Setup PostgreSQL
sudo apt install postgresql postgresql-contrib
sudo -u postgres createuser -s renttech
sudo -u postgres psql
```

### Configure Environment
```bash
cp .env.example .env
nano .env
```

### Start with PM2
```bash
pm2 start npm --name "renttech" -- run start
pm2 save
pm2 startup
```

### Setup Nginx
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/renttech
```

Add configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/renttech /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Database Setup on Hostinger

### Option A: Hostinger Managed PostgreSQL
1. Hosting → Databases → Create PostgreSQL
2. Note the connection details
3. Update DATABASE_URL in .env

### Option B: External Database (Supabase/Free)
Use free tier from:
- https://supabase.com (free PostgreSQL)
- https://neon.tech (free serverless PostgreSQL)

Example Supabase connection:
```
DATABASE_URL=postgresql://postgres:password@db.xxx.supabase.co:5432/postgres
```

---

## Domain Setup
1. Buy domain on Hostinger
2. Point DNS to your server IP
3. Wait for propagation (up to 24 hours)