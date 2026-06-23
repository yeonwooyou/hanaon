# Hanaon

Retreat web app for login, rooms, groups, schedules, announcements, and admin updates.

## Getting Started

First, install dependencies and prepare the local database:

```bash
cp .env.example .env.local
npm install
npm run db:up
npm run db:migrate
npm run db:seed
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Local PostgreSQL

The app uses Docker PostgreSQL for local development.

```bash
npm run db:up        # start PostgreSQL
npm run db:generate  # generate Drizzle migrations after schema changes
npm run db:migrate   # apply migrations
npm run db:seed      # load retreat rooms, groups, schedules, and test announcement
npm run db:studio    # inspect data in Drizzle Studio
```

If PostgreSQL is not running or `DATABASE_URL` is missing, the app falls back to the static retreat data so the UI remains usable during development.

Seeded demo accounts:

```txt
admin:  demo@hanaon.local / hanaon1234
member: demo2@hanaon.local / hanaon1234
```

## Oracle Cloud Staging Deploy

The production-like deployment target is one Oracle Cloud Always Free VM running Docker Compose.

```txt
Caddy -> Next.js app -> PostgreSQL
```

Prepare the server:

```bash
chmod +x scripts/setup-oracle-vm.sh
./scripts/setup-oracle-vm.sh
```

Log out and back in so the Docker group applies.

Open these ports in the Oracle Cloud security list or network security group:

```txt
22/tcp
80/tcp
443/tcp
```

Clone the project and create the production environment file:

```bash
cp .env.production.example .env.production
```

Edit `.env.production` on the server:

```txt
APP_DOMAIN=your-domain.example
ACME_EMAIL=you@example.com
POSTGRES_PASSWORD=use-a-long-random-password
AUTH_SECRET=use-a-long-random-session-secret
DATABASE_URL=postgres://hanaon:use-a-long-random-password@postgres:5432/hanaon
```

For a temporary HTTP-only staging deploy before a domain is ready, use:

```txt
APP_DOMAIN=:80
```

Start the stack:

```bash
chmod +x scripts/deploy-prod.sh
./scripts/deploy-prod.sh
```

Run the seed only on the first staging setup if you want the sample retreat data:

```bash
RUN_SEED=1 ./scripts/deploy-prod.sh
```

Check the app:

```bash
curl https://your-domain.example/api/health
```

Create a database backup:

```bash
chmod +x scripts/backup-db.sh
./scripts/backup-db.sh
```

Useful production commands:

```bash
docker compose -f docker-compose.prod.yml logs -f app
docker compose -f docker-compose.prod.yml logs -f caddy
docker compose -f docker-compose.prod.yml ps
docker compose -f docker-compose.prod.yml restart app
```

For staging without a domain, use `APP_DOMAIN=:80`. For HTTPS, point a real DNS record to the VM and set `APP_DOMAIN` to that domain. Caddy needs the domain to resolve to the server to issue HTTPS certificates.

## Deploy Update Flow

After changing code:

```bash
git pull
./scripts/backup-db.sh
./scripts/deploy-prod.sh
curl https://your-domain.example/api/health
```

Run `RUN_SEED=1 ./scripts/deploy-prod.sh` only when intentionally loading seed data.
