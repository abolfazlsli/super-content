# Ba'sat Content

<p align="center">
  <img src="./public/images/logo/logo.webp" alt="Ba'sat Content" width="180" />
</p>

<p align="center">
  A modern, Persian-first educational content platform built with Next.js, React, and Ant Design.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs" />
  <img alt="React" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white" />
</p>

**Ba'sat Content** is a responsive educational marketplace for discovering, filtering, and publishing learning resources. It includes a public catalog, user authentication, role-based dashboards, dynamic content fields, and API-driven management tools for administrators and content managers.

## Highlights

- RTL, mobile-first Persian interface with Vazirmatn and Lahzeh fonts
- Educational content discovery with categories, search, sorting, and pagination
- Free, public, and paid content models
- Student, manager, and administrator dashboards
- Dynamic forms and configurable content fields
- Favorites, notifications, profiles, wallet, and content management
- Role and permission workflows for platform administration
- SEO metadata, structured data, canonical URLs, and Open Graph support
- Security-focused headers, CSP, standalone Next.js output, and Docker deployment

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 19, Ant Design 6, Tailwind CSS 4 |
| Language | TypeScript 5 |
| State | Zustand |
| HTTP Client | Axios |
| Icons | Ant Design Icons, Lucide React |
| Fonts | Vazirmatn, Lahzeh |
| Deployment | Docker, Node.js 22 standalone server |

## Application Areas

| Area | Available routes |
| --- | --- |
| Public website | `/`, `/about-us`, `/contents`, `/contents/[id]` |
| Authentication | `/login`, `/register` |
| Student dashboard | `/dashboard` |
| Manager dashboard | `/dashboard` |
| Administrator dashboard | `/dashboard` |

Dashboard views are selected from the authenticated user's role:

- **Student:** favorites, submitted content, notifications, profile, and wallet
- **Manager:** content creation and editing, instances, favorites, notifications, and wallet
- **Administrator:** content review, role and field management, user administration, and notifications

## Getting Started

### Prerequisites

- Node.js 22 or later
- npm
- A running instance of the Education Platform API

### Local Development

```bash
git clone https://github.com/abolfazlsli/super-content.git
cd super-content
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API | `http://127.0.0.1:8000` |
| `NEXT_PUBLIC_SITE_URL` | Public website URL used for metadata and canonical links | `http://localhost:3000` |

Example `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

The API contract is documented in [`openapi.json`](./openapi.json). API routes cover authentication, users, files, categories, content fields, entries, instances, permissions, roles, notifications, and partner management.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run build` | Create a production build |
| `npm run start` | Start the standalone production server |
| `npm run verify` | Run type checking and a production build |

Bundle analysis is available with:

```bash
ANALYZE=true npm run build
```

## Docker

Build and run the production image:

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=http://127.0.0.1:8000 \
  --build-arg NEXT_PUBLIC_SITE_URL=http://localhost:3000 \
  -t basat-content .

docker run --rm -p 3000:3000 basat-content
```

The container runs the optimized standalone Next.js server on port `3000`.

## Project Structure

```text
app/
  (landingzone)/        Public catalog and informational pages
  (loginzone)/          Login and registration
  (dashboardzone)/      Role-specific dashboard routes
  data/                 Shared application metadata
src/
  components/           Feature and reusable UI components
  hooks/                Reusable client hooks
  providers/            Authentication and application providers
  services/             API clients and domain services
  store/                Zustand state
  utils/                URL, validation, and utility helpers
public/
  fonts/                Local web fonts
  images/               Logo, banners, and course assets
openapi.json            Backend API specification
```

## API Integration

Requests are handled through an Axios client that:

- Uses `NEXT_PUBLIC_API_URL` as the configured base URL
- Sends bearer tokens stored in the access cookie
- Supports JSON and `multipart/form-data` requests
- Applies a 15-second request timeout
- Normalizes and constructs uploaded-file URLs

Authentication and dashboard pages are role-aware and depend on the backend user profile and permission model.
