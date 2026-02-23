# Uplifterra - Mental Health & Motivation Platform

## Overview

Uplifterra is a mobile-first mental health and motivation platform designed to provide a supportive, uplifting experience through inspirational content, wellness guides, and personal growth tracking. Originally conceived as a dashboard builder, the project has evolved into a dedicated space for mental wellness and personal growth.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and data fetching

**UI Component System:**
- Shadcn/ui component library (New York variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Mobile-first responsive design with breakpoints at 768px
- Custom color system using HSL values for theming support

**State Management:**
- Local React state for UI interactions and widget management
- LocalStorage for persisting saved dashboards
- React Query for caching and synchronizing server data

**Key Design Patterns:**
- Component composition with Radix UI primitives
- Custom hooks for mobile detection (`useIsMobile`) and toast notifications
- Path aliases (@/, @shared/, @assets/) for clean imports

**Accessibility Features:**
- Reduced motion support via `useReducedMotion` hook (respects system preferences and responds to changes)
- Skip-to-content link for keyboard navigation
- Lazy loading images with `LazyImage` component using intersection observer
- CSS-level reduced motion fallbacks for all animations and transitions

**Visualization Library:**
- Recharts for all chart widgets (bar, line, pie, donut)
- React Grid Layout for drag-and-drop dashboard canvas

**Mobile-First Features:**
- Bottom navigation bar for mobile (hidden on desktop)
- Touch-optimized with 44px minimum tap targets
- Slide-up sheets for mobile, sidebars for desktop
- Responsive grid layouts (1 column mobile, 2-4 columns desktop)

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- Dual-mode setup: development (Vite middleware) and production (static serving)
- RESTful API endpoints under `/api` prefix

**Development vs Production:**
- Development: Vite dev server with HMR integrated via middleware
- Production: Pre-built static assets served from `dist/public`
- Custom logging middleware for API request tracking

**API Routes:**
- `GET/POST /api/dashboards` - Dashboard CRUD operations
- `GET/PUT/DELETE /api/dashboards/:id` - Individual dashboard management
- `GET/POST /api/data-sources` - Data source management
- `POST /api/data-sources/upload` - File upload for CSV/JSON data sources
- `GET/POST /api/journal` - Guided journal entries (authenticated)
- `GET/POST /api/wellness-goals` - Daily wellness goal tracking (authenticated)
- `GET /api/wellness-score` - Computed wellness score from goals/mood/streak/journal (authenticated)
- Multer middleware for handling multipart file uploads

**Data Validation:**
- Zod schemas for runtime type validation
- Shared schema definitions between client and server (`@shared/schema`)

### Data Storage Solutions

**Current Implementation:**
- In-memory storage (`MemStorage` class) for development/prototype
- Maps for storing dashboards and data sources
- UUID-based resource identification

**Database Schema (Prepared for Migration):**
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts` for type safety
- Migration files directory: `./migrations`
- Connection via `@neondatabase/serverless` driver

**Data Models:**
- **Dashboard**: Contains widgets array, layout configuration
- **Widget**: Type (metric/bar/line/pie/donut/table), position (x,y,w,h), data source reference, visualization config
- **DataSource**: Name, type (CSV/JSON), parsed data array, column definitions
- **Widget Config**: Color presets, axis keys, grid/legend visibility toggles

**Chart Color Presets:**
- Predefined color schemes: Ocean, Sunset, Forest, Purple, Pink, Mono
- Applied consistently across visualization widgets

### External Dependencies

**Third-Party UI Libraries:**
- Radix UI component primitives (20+ components for accessible interactions)
- Recharts for data visualization
- React Grid Layout for drag-and-drop positioning
- Lucide React for icon system
- CMDK for command palette functionality
- Vaul for drawer/sheet components

**Form Management:**
- React Hook Form with Hookform Resolvers
- Zod for schema validation integration

**Utility Libraries:**
- date-fns for date manipulation
- clsx and tailwind-merge for className composition
- class-variance-authority for component variants
- nanoid for unique ID generation

**Database & Backend:**
- Drizzle ORM with Drizzle Kit for schema management
- Neon serverless PostgreSQL driver
- connect-pg-simple for PostgreSQL session storage (configured but not actively used)
- Multer for file upload handling

**Development Tools:**
- Replit-specific plugins for Vite (runtime error overlay, cartographer, dev banner)
- ESBuild for production server bundling
- PostCSS with Autoprefixer for CSS processing

**Font Loading:**
- Google Fonts: Inter (primary typography)
- SF Mono (data/numeric display - referenced in CSS variables)

**Authentication System:**
- Custom username/password authentication (server/auth.ts)
- Bcrypt password hashing (10 salt rounds)
- Express session with PostgreSQL store (connect-pg-simple)
- Session cookies with SameSite=lax, HttpOnly, 1-week expiry
- Auth routes: POST /api/auth/signup, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me
- Zod validation for signup (username min 3 chars, valid email, password min 6 chars)
- useAuth hook (client/src/hooks/use-auth.ts) for React integration

**Auth Pages:**
- /login - Login with username/password, password visibility toggle
- /signup - Create account with username, email, password, confirm password
- /dashboard - Protected user dashboard with welcome message

**File Upload:**
- Multer with memory storage for CSV/JSON parsing
- Server-side validation and transformation of uploaded data