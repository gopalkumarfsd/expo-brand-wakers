# Expo Brand Wakers

Expo Brand Wakers is a full-stack website and admin dashboard for an exhibition, branding, and digital marketing company. The project includes a public website, enquiry management, portfolio and gallery management, visitor analytics, and a static interactive chatbot.

## Features

- Exhibition stand design and fabrication services
- Graphic design and brand identity services
- Web, social media, and digital branding services
- Responsive Next.js public website
- English and Hindi website support
- Contact and enquiry forms
- Secure admin login
- Portfolio and gallery management
- Subscriber management
- Visitor tracking and dashboard statistics
- CRM follow-up reminders through email
- Static rule-based chatbot
- SEO metadata, sitemap, and robots configuration

## Tech Stack

### Frontend

- Next.js 16
- React 19
- Tailwind CSS 4
- Three.js / React Three Fiber
- Lucide React

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- JWT authentication
- bcrypt password hashing
- Nodemailer
- Helmet and CORS

## Project Structure

```text
expo-brand-wakers/
|-- app/                    # Next.js App Router pages and routes
|-- src/
|   |-- Page-Components/    # Main page components
|   |-- components/         # Reusable and admin components
|   |-- i18n/               # Language support
|   |-- assets/             # Images and media
|-- public/                 # Public static assets
|-- backend/
|   |-- config/             # MongoDB configuration
|   |-- controllers/        # Request handlers
|   |-- middleware/         # Authentication and rate limiting
|   |-- models/             # Mongoose models
|   |-- routes/             # Express API routes
|   |-- scripts/            # Database seed scripts
|   |-- uploads/            # Uploaded files
|   |-- utils/              # Email and scheduler utilities
|   |-- server.js           # Express application entry point
|-- package.json
|-- next.config.mjs
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB local instance or MongoDB Atlas

## Installation

Install frontend dependencies from the project root:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

## Frontend Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5001
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

| Variable | Required | Description |
|---|---:|---|
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the Express backend |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public website URL |

## Backend Environment Variables

Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/expo-brand-wakers

ADMIN_USER=admin
ADMIN_PASS_HASH=<bcrypt-password-hash>
JWT_SECRET=<long-random-secret>

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
EMAIL_USER=sender@example.com
EMAIL_PASS=<email-password-or-app-password>

FRONTEND_URL=http://localhost:3000
# Multiple origins can be comma-separated:
FRONTEND_URLS=http://localhost:3000,http://127.0.0.1:3000

PUBLIC_BASE_URL=http://localhost:5001
```

| Variable | Required | Description |
|---|---:|---|
| `PORT` | No | Backend port; defaults to `5001` |
| `MONGO_URI` | Yes | MongoDB connection string |
| `ADMIN_USER` | Yes | Admin dashboard username |
| `ADMIN_PASS_HASH` | Yes | bcrypt hash of the admin password |
| `JWT_SECRET` | Yes | JWT signing secret |
| `SMTP_HOST` | For email | SMTP server hostname |
| `SMTP_PORT` | For email | SMTP server port |
| `SMTP_SECURE` | For email | Use `true` for TLS/SSL or `false` otherwise |
| `EMAIL_USER` | For email | Sender email address |
| `EMAIL_PASS` | For email | SMTP password or app password |
| `FRONTEND_URL` | Production | Allowed frontend origin |
| `FRONTEND_URLS` | Production | Comma-separated allowed frontend origins |
| `PUBLIC_BASE_URL` | No | Public backend URL used for generated media URLs |

### Generate an Admin Password Hash

```bash
cd backend
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 12))" "YOUR_ADMIN_PASSWORD"
```

Paste the generated value into the `ADMIN_PASS_HASH` setting in `backend/.env`. Do not store the plain-text password in the source code or repository.

## Run Locally

Start the frontend:

```bash
npm run dev
```

The frontend normally runs at `http://localhost:3000`.

Start the backend in another terminal:

```bash
cd backend
npm run dev
```

The backend normally runs at `http://localhost:5001`.

For a production backend process:

```bash
cd backend
npm start
```

## Static Chatbot

The website chatbot uses frontend rule-based responses. It does not require an external AI model, API key, or local inference server.

The chatbot:

- Displays predefined service responses
- Detects relevant keywords in user messages
- Supports English and Hindi text
- Provides contact and quotation actions
- Opens the project enquiry form

## Seed Gallery Data

Seed demo gallery data:

```bash
cd backend
npm run seed:gallery
```

Configure `MONGO_URI` in `backend/.env` before running the seed script.

## Available Scripts

### Frontend

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Starts the built Next.js application |
| `npm run lint` | Runs ESLint checks |

### Backend

| Command | Purpose |
|---|---|
| `npm start --prefix backend` | Starts the backend server |
| `npm run dev --prefix backend` | Starts the backend server with Nodemon |
| `npm run seed:gallery --prefix backend` | Seeds demo gallery images |

## Main API Routes

| Route | Purpose |
|---|---|
| `/api/inquiries` | Inquiry submission and management |
| `/api/subscribers` | Newsletter subscriber management |
| `/api/admin` | Admin authentication |
| `/api/visitor*` | Visitor tracking and statistics |
| `/api/portfolio` | Portfolio data and uploads |
| `/api/gallery` | Service gallery data |
| `/uploads` | Static uploaded files |

## Admin Dashboard

The admin dashboard is available at `/admin`. Configure `ADMIN_USER` and a bcrypt-generated `ADMIN_PASS_HASH` to enable login.

## Production Build

Verify the frontend:

```bash
npm run lint
npm run build
```

For production deployment:

- Set `NEXT_PUBLIC_API_URL` to the production backend URL.
- Set `NEXT_PUBLIC_SITE_URL` to the public domain.
- Add the exact production frontend origin to `FRONTEND_URL` or `FRONTEND_URLS`.
- Use secure MongoDB and SMTP credentials.
- Use a strong `JWT_SECRET` and a unique admin password.
- Deploy the frontend and backend over HTTPS.

## Security Notes

- Do not commit `.env` or `.env.local` files to version control.
- Do not store secrets in variables prefixed with `NEXT_PUBLIC_*`, because those values are exposed to the browser.
- Manage MongoDB, SMTP, and JWT credentials with a secure secrets manager in production.
- Use a strong admin password and rotate credentials periodically.

## License

No license is currently specified for this project.
