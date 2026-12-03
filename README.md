# Expo Brand Wakers

A full-stack website for an exhibition and branding company, with an admin dashboard, enquiry management, portfolio, gallery, and visitor tracking.

## Tech Stack

- Frontend: Next.js, React, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB
- Authentication: JWT

## Requirements

- Node.js 20 or newer
- npm
- MongoDB

## Installation

Install frontend packages:

```bash
npm install
```

Install backend packages:

```bash
cd backend
npm install
```

## Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/expo-brand-wakers

ADMIN_USER=admin
ADMIN_PASS_HASH=your-bcrypt-password-hash
JWT_SECRET=your-long-random-secret

FRONTEND_URL=http://localhost:3000
PUBLIC_BASE_URL=http://localhost:5001

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=sender@example.com
EMAIL_PASS=your-email-password
```

Generate a bcrypt password hash:

```bash
cd backend
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 12))" "YOUR_PASSWORD"
```

Put the generated hash in `ADMIN_PASS_HASH`.

## Run the Project

Start the frontend:

```bash
npm run dev
```

Frontend: `http://localhost:3000`

Start the backend in a second terminal:

```bash
cd backend
npm run dev
```

Backend: `http://localhost:5001`

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Start production build |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
|---|---|
| `npm start --prefix backend` | Start backend server |
| `npm run dev --prefix backend` | Start backend with Nodemon |
| `npm run seed:gallery --prefix backend` | Seed gallery data |

## Admin Dashboard

Open `http://localhost:3000/admin`.

Sign in using `ADMIN_USER` and the password for `ADMIN_PASS_HASH`.

## Production

Before deployment:

- Set production URLs in the environment variables.
- Add the frontend origin to `FRONTEND_URL`.
- Use strong MongoDB, SMTP, JWT, and admin credentials.
- Do not commit `.env` or `.env.local`.
