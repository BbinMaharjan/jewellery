<p align="center">
  <img src="public/images/banner.svg" alt="Jewellery Rate Management System" width="100%">
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47a248?logo=mongodb&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white">
  <img alt="Auth.js" src="https://img.shields.io/badge/Auth-NextAuth%20%2F%20Auth.js-8b5cf6">
</p>

# Jewellery Rate Management System

A full-stack web application for a jewellers shop in **Nepal** to publish its **daily gold and silver rates**. Customers see the latest published prices on a clean, responsive website, and shop administrators log in to a private dashboard to add, edit, publish and manage those rates.

Rates are entered manually by the administrator and stored in MongoDB. The public site always shows the **most recent published** rate.

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Data Model](#data-model)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Pages and API](#pages-and-api)
- [Business Rules](#business-rules)
- [Out of Scope](#out-of-scope)
- [Deployment](#deployment)
- [Security Notes](#security-notes)

## Features

**Public website**

- Hero section with "Today's Gold & Silver Rates"
- Gold table: 24K and 22K, per **Tola** and per **10 Gram**
- Silver table: per Tola and per 10 Gram
- Effective date and disclaimer for the displayed rates
- Rate history page and a recent-history preview
- About and Contact sections (address, phone, email, social links)
- Responsive layout for desktop, tablet and mobile

**Admin dashboard**

- Secure login at `/admin/login` (no public registration)
- Dashboard with summary cards
- Create, edit, publish, unpublish and delete daily rates
- Rate list with pagination, search and date filtering
- Shop settings management (name, address, contact, about text)
- Admin routes protected by middleware

## Architecture

<p align="center">
  <img src="public/images/architecture.svg" alt="System architecture diagram" width="90%">
</p>

The public site and the admin dashboard are served by the same Next.js App Router application. Route handlers under `/api/*` talk to MongoDB through Mongoose, and `middleware.ts` guards everything under `/admin` and `/api/admin`.

## Tech Stack

| Area                 | Technology                                                    |
| -------------------- | ------------------------------------------------------------- |
| Framework            | Next.js 16 (App Router), React 19                             |
| Language             | TypeScript                                                    |
| Styling / UI         | Tailwind CSS 4, Ant Design, Lucide React icons                |
| Database             | MongoDB with Mongoose (`mongoose-paginate-v2` for pagination) |
| Auth                 | NextAuth / Auth.js (credentials provider, JWT), `bcryptjs`    |
| Forms and validation | React Hook Form, Zod                                          |
| Charts               | Recharts                                                      |

## Project Structure

```
.
├── app/
│   ├── page.tsx              # Public home page
│   ├── rates/                # Today's rates and rate history
│   ├── about/  contact/      # Public info pages
│   ├── admin/                # Login, dashboard, rates, settings
│   └── api/                  # auth, rates (today / history), settings, admin/rates
├── components/public/        # Header, hero, gold/silver tables, footer, ...
├── lib/                      # auth, mongodb, api helpers, dbSeed
├── models/                   # Mongoose models: Admin, DailyRate, ShopSettings
├── middleware.ts             # Admin route protection
├── requirements.md           # Full Software Requirements Specification (SRS)
└── READ_ME_FIRST.txt         # Implementation summary
```

## Data Model

<p align="center">
  <img src="public/images/data-model.svg" alt="Data model diagram" width="90%">
</p>

- **admins**: administrator accounts with bcrypt-hashed passwords and a role.
- **dailyRates**: one record per calendar date (unique), holding gold 24K/22K and silver prices per Tola and per 10 Gram, a `draft` / `published` status, remarks and the creating admin.
- **shopSettings**: a single document with shop name, address, phone, email, social URLs and about text.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- A MongoDB instance (local, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### Installation

```bash
git clone https://github.com/BbinMaharjan/jewellers.git
cd jewellers
npm install
```

### Configure the environment

Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb://localhost:27017/jeweller_shop
NEXTAUTH_SECRET=replace-with-a-long-random-string
```

### Seed the first admin

`lib/dbSeed.ts` creates the initial administrator account. Run it once, for example:

```bash
npx tsx lib/dbSeed.ts
```

Default seeded credentials:

| Email                 | Password   |
| --------------------- | ---------- |
| `admin@jewellers.com` | `admin123` |

> Change this password immediately after the first login.

### Run the app

```bash
npm run dev
```

- Public site: <http://localhost:3000>
- Admin login: <http://localhost:3000/admin/login>

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # lint the code
```

## Environment Variables

| Variable          | Required         | Description                                                                                        |
| ----------------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| `MONGODB_URI`     | Yes (production) | MongoDB connection string. Falls back to `mongodb://localhost:27017/jeweller_shop`.                |
| `NEXTAUTH_SECRET` | Yes (production) | Secret used to sign session tokens. A development fallback exists in code, so always set your own. |

## Pages and API

**Pages**

| Route                              | Access | Purpose                                 |
| ---------------------------------- | ------ | --------------------------------------- |
| `/`                                | Public | Home with today's gold and silver rates |
| `/rates`, `/rates/history`         | Public | Current rates and historical records    |
| `/about`, `/contact`               | Public | Shop information                        |
| `/admin/login`                     | Public | Admin sign-in                           |
| `/admin/dashboard`                 | Admin  | Summary cards                           |
| `/admin/rates`, `/admin/rates/new` | Admin  | List, create and edit rates             |
| `/admin/settings`                  | Admin  | Shop settings                           |

**API routes**

| Endpoint             | Access         | Purpose                                                  |
| -------------------- | -------------- | -------------------------------------------------------- |
| `/api/rates/today`   | Public         | Latest published rate                                    |
| `/api/rates/history` | Public         | Published rate history (pagination, search, date filter) |
| `/api/settings`      | Public / Admin | Read shop info, update settings                          |
| `/api/admin/rates`   | Admin          | List and create rates                                    |
| `/api/auth`          | Public         | Authentication                                           |

## Business Rules

- All dates are normalised to **Asia/Kathmandu (UTC+05:45)** so UTC never shifts the calendar day.
- Only **one rate record per date** is allowed.
- Only **published** records are visible publicly; drafts never appear.
- The displayed "today" rate is the latest effective date with status `published`. Editing an older record never replaces a newer published rate.
- **1 Tola = 11.6638 grams.** Admins enter both the Tola and 10 Gram prices manually, with no automatic conversion.
- Currency is **NPR**, formatted like `NPR 245,000`.

## Out of Scope

This is a rate display and management system only. It intentionally has no product catalog, shopping cart, checkout or payments, customer accounts, orders or inventory.

## Deployment

The app is designed for [Vercel](https://vercel.com) with MongoDB Atlas:

1. Push the repository to GitHub and import it in Vercel.
2. Add `MONGODB_URI` and `NEXTAUTH_SECRET` as environment variables.
3. Deploy, then seed the admin account against the production database.

## Security Notes

- Passwords are hashed with bcrypt before storage.
- Sessions use JWT in HTTP-only cookies; there is no public sign-up.
- Change the default admin password and set a strong `NEXTAUTH_SECRET` before going live.
