# Legitmacy Wear - Authentic Fashion E-Commerce Platform

A modern, full-stack e-commerce platform built with React and Vite for authentic fashion retail.

## Project Structure

```
legitmacy/
├── frontend/              # React Frontend Application
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context for state management
│   │   ├── App.jsx        # Main App component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── public/            # Static assets (images, etc.)
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind CSS configuration
│   ├── postcss.config.js  # PostCSS configuration
│   ├── index.html         # HTML template
│   └── package-lock.json
│
├── backend/               # Backend API (Node.js/Express)
│   ├── models/            # Database models (to be created)
│   ├── routes/            # API routes (to be created)
│   ├── controllers/       # Route controllers (to be created)
│   ├── middleware/        # Custom middleware (to be created)
│   └── server.js          # Entry point (to be created)
│
└── README.md              # This file
```

## Frontend

A React-based single-page application with modern UI components and animations.

### Features

- **Responsive Design** - Built with Tailwind CSS for mobile-first approach
- **Advanced Animations** - Framer Motion, GSAP, and custom animations (BorderGlow, GradientBlinds, RotatingText, etc.)
- **Component Library** - Reusable components for efficient development
- **E-Commerce Functionality** - Stripe integration for payments
- **Routing** - React Router for navigation

### Frontend Tech Stack

- **React** 18.2.0
- **Vite** 5.0.0 - Fast build tool and dev server
- **Tailwind CSS** 3.3.6 - Utility-first CSS framework
- **Framer Motion** 10.16.4 - Animation library
- **GSAP** 3.12.2 - Professional animation platform
- **React Router DOM** 6.18.0 - Client-side routing
- **Axios** 1.6.0 - HTTP client
- **Stripe** React integration for payments

### Frontend Getting Started

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

The dev server will be available at `http://localhost:5173/`

### Frontend Components

- **BorderGlow** - Glowing border effect component
- **CardNav** - Navigation card component
- **CircularGallery** - Gallery with circular layout
- **GlareHover** - Glare/shine effect on hover
- **GradientBlinds** - Gradient blind animation effect
- **Logo** - Brand logo component
- **RotatingText** - Text rotation animation
- **ScrollFloat** - Floating animation on scroll

## Backend

Backend API for authentication, product management, orders, and payments.

### Backend Setup (To be implemented)

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Planned Backend Features

- User authentication and authorization
- Product management
- Order processing
- Payment processing with Stripe
- Inventory management
- Admin dashboard API

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd legitmacy
```

2. Install dependencies (monorepo)

```bash
npm install
```

3. Run in development (frontend + backend together)

```bash
npm run dev
```

- Frontend dev server: `http://localhost:5173`
- Backend API: `http://localhost:5000/api/health`

## Available Scripts

### Root (Recommended)

- `npm run dev` - Run backend + frontend in dev mode
- `npm run build` - Build frontend for production (`frontend/dist`)
- `npm start` - Start backend server (serves API + built frontend)
- `npm run lint` - Lint backend + frontend

### Production / Deployment

This repo deploys as a single service:

1. Build step:

```bash
npm install
npm run build
```

2. Start command:

```bash
npm start
```

In production, the backend serves the built frontend from `frontend/dist`, so you can deploy one Node service instead of two.

### Deploy Frontend to Vercel (Frontend Only)

If you want to host only the React/Vite frontend on Vercel:

1. Create a new Vercel project and select this repo.
2. In **Project Settings → General → Root Directory**, set it to `frontend`.
3. Use these settings (Vercel usually auto-detects Vite):

- **Install Command**: `npm install`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

This repo includes a SPA fallback config for Vercel routing at `frontend/vercel.json`.

Backend note: if/when the frontend needs to call the API, deploy the backend separately (Render/Railway/etc.) and point your frontend requests to that backend URL (or add a Vercel rewrite for `/api`).

### Deploy Backend to Render (Backend Only)

1. Create a new **Web Service** on Render and select this repo.
2. Set **Root Directory** to `backend`.
3. Use these settings:

- **Build Command**: `npm install`
- **Start Command**: `npm start`

4. Set environment variables (Render → Environment):

- `NODE_ENV` = `production`
- `CORS_ORIGIN` = your Vercel domain (example: `https://your-app.vercel.app`)

Health check:

- `GET /api/health`

Blueprint option: this repo includes a Render Blueprint file at `render.yaml`.

## Technologies Used

### Frontend

- React 18
- Vite
- Tailwind CSS
- TypeScript ready
- Stripe Payment Integration
- Advanced Animation Libraries (Framer Motion, GSAP)

### Backend (Planned)

- Node.js
- Express.js
- Database (TBD)
- Authentication (JWT)
- Stripe API

## Styling

The project uses:

- **Tailwind CSS** for utility-first styling
- **PostCSS** for CSS transformations
- **Custom CSS** in `src/index.css`

## Version

1.0.0

## Description

Legitmacy Wear - Authentic Fashion E-Commerce Platform
