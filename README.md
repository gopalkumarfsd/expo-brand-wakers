# Expo Brand Wakers

A full-stack Next.js website for an exhibition and branding company. It includes a public website, admin dashboard, inquiries, subscribers, portfolio, gallery, visitor analytics, and automated follow-up emails.

## Technology

| Area | Stack |
|---|---|
| Frontend | Next.js 16, React 19, Tailwind CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Authentication | bcrypt password verification, JWT, HTTP-only cookie |
| Email | Nodemailer |

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB 6 or newer (local or hosted)
- An SMTP account for email notifications

## Quick Start

From the project root:

```bash
npm install
cp .env.example .env.local
```

In a second terminal, install and configure the backend:

```bash
cd backend
npm install
cp .env.example .env
```

Update the copied environment files before starting the application.

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend from the project root:

```bash
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5001`
- Admin: `http://localhost:3000/admin`

## Environment Configuration

### Frontend: `.env.local`

Use [`.env.example`](./.env.example) as the template.

```env
NEXT_PUBLIC_API_URL=http://localhost:5001
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Both variables are public. Never place a database password, JWT secret, SMTP password, or admin password in a `NEXT_PUBLIC_*` variable.

### Backend: `backend/.env`

Use [`backend/.env.example`](./backend/.env.example) as the template.

```env
NODE_ENV=development
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/expo-brand-wakers

ADMIN_USER=admin
ADMIN_PASS_HASH=
JWT_SECRET=

FRONTEND_URL=http://localhost:3000
FRONTEND_URLS=http://localhost:3000,http://127.0.0.1:3000
PUBLIC_BASE_URL=http://localhost:5001

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=sender@example.com
EMAIL_PASS=
```

### Generate an Admin Password Hash

Never store the admin's plaintext password in `.env`.

```bash
cd backend
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 12))" "REPLACE_WITH_A_STRONG_PASSWORD"
```

Copy only the generated bcrypt hash into `ADMIN_PASS_HASH`.

### Generate a JWT Secret

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Use the result as `JWT_SECRET`, and keep the value unchanged across restarts.

## Available Commands

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production build |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
|---|---|
| `npm start --prefix backend` | Start the backend |
| `npm run dev --prefix backend` | Start the backend with Nodemon |
| `npm run seed:gallery --prefix backend` | Seed gallery data |

## API Groups

The backend exposes routes for:

- `/api/inquiries`
- `/api/subscribers`
- `/api/admin`
- `/api/portfolio`
- `/api/gallery`
- `/api/content`
- Visitor and website statistics routes under `/api`

### Website Content CMS

The admin dashboard includes a **Website Content** editor for all public pages.
Each page is stored as a JSON object under a unique page key. The public
website loads the published JSON and falls back to the existing page component
when no published content exists.

Supported page keys:

- `home`
- `about`
- `contact`
- `faq`
- `privacy`
- `terms`
- `our-presence`
- `our-work`
- `exhibition-stand-design`
- `graphic-design-brand-identity`
- `web-social-digital-branding`

## Security Configuration

The backend includes:

- Helmet security headers
- An allowlist for CORS origins
- 100 KB limits for JSON and URL-encoded request bodies
- HTTP-only, short-lived admin JWT cookies
- A 10-minute login limiter with five attempts per IP window
- JWT verification restricted to the HS256 algorithm
- Environment-based cookie security
- Static upload filtering for dotfiles

Before production deployment:

1. Set `NODE_ENV=production`.
2. Use HTTPS for the frontend and backend.
3. Set `FRONTEND_URL` or `FRONTEND_URLS` to exact HTTPS origins only.
4. Set a unique MongoDB user with least-privilege database access.
5. Set a strong, randomly generated `JWT_SECRET` and admin password hash.
6. Use an SMTP account dedicated to this application.
7. Set `PUBLIC_BASE_URL` to the public HTTPS backend URL.
8. Ensure MongoDB and the backend are not publicly exposed unless required and protected.
9. Keep `.env`, `.env.local`, database credentials, tokens, and SMTP passwords out of source control.
10. Replace the example values and rotate credentials immediately if a secret is exposed.

## Deployment Notes

- Deploy the Next.js frontend and Express backend as separate services.
- Configure production environment variables in the hosting provider, not in repository files.
- Add all production frontend origins to `FRONTEND_URLS`, separated by commas.
- Configure CORS and cookies consistently when frontend and backend use different domains.
- Use an external persistent MongoDB database and persistent storage for production uploads.
- Run `npm run build` before starting the Next.js production server.

## Troubleshooting

### CORS error

Confirm the exact browser origin is included in `FRONTEND_URL` or `FRONTEND_URLS`.

### MongoDB connection failure

Confirm `MONGO_URI`, database credentials, network access, and MongoDB availability.

### Admin login fails

Confirm `ADMIN_USER`, `ADMIN_PASS_HASH`, and `JWT_SECRET` are set in `backend/.env`. Generate a new bcrypt hash if required.

### Email is not sent

Confirm SMTP host, port, secure mode, username, password, and whether the provider permits application or API credentials.
