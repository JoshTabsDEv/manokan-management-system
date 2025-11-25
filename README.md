## Manokan Management System

Simple role-based CRUD dashboard for tracking chicken batches. Built with Next.js App Router, Tailwind, MySQL (via `mysql2`), and NextAuth for both admin credentials and Google OAuth login.

### Features
- Admin-only CRUD over `chickens` table
- Viewer dashboard (Google logins become users automatically)
- NextAuth credentials provider using default `admin/admin`
- RESTful API routes backed by MySQL, ready for Vercel deploy

### 1. Environment variables
Copy `env.example` to `.env.local` (or configure in Vercel) and update the values:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=long-random-string
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

MYSQL_HOST=...
MYSQL_PORT=3306
MYSQL_DATABASE=manokan
MYSQL_USER=...
MYSQL_PASSWORD=...

ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin
```

> Google OAuth requires the callback `https://YOUR_DOMAIN/api/auth/callback/google` (replace domain for local dev).

### 2. Provision the database

```sql
-- run inside your MySQL database
source db/schema.sql;
```

The dashboard expects a table named `chickens` with the columns defined in `db/schema.sql`.

### 3. Install & run

```bash
npm install
npm run dev
# Visit http://localhost:3000
```

Admin users can log in with the credential form; all Google sign-ins are stored as read-only viewers.

### 4. Deploy to Vercel
1. Push this folder (`manokan-ms`) to your Git repository.
2. Create a Vercel project that points to the same directory.
3. Add the environment variables from `env.example` in the Vercel dashboard.
4. Provision a production MySQL database (e.g., PlanetScale, Neon/MySQL, etc.) and run `db/schema.sql`.
5. Trigger a deployment—no extra build steps are required beyond `npm run build`.

### Tech stack
- Next.js 16 App Router + Route Handlers
- Tailwind CSS v4
- NextAuth (credentials + Google providers, JWT sessions)
- MySQL with `mysql2/promise`
