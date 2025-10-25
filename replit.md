# NutriScan - QR Code Nutrition Scanner

## Overview

NutriScan is a mobile-first web application that allows users to scan product barcodes using their device camera to instantly view nutritional information. The application fetches product data from the Open Food Facts API and maintains a local scan history for quick access to previously scanned items.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter (lightweight client-side routing)
- Home page: Displays recent scan history
- Scanner page: Activates device camera for barcode scanning
- Product page: Shows detailed nutritional information for scanned products
- Not found page: 404 error handling

**UI Component Library**: shadcn/ui (Radix UI primitives with Tailwind CSS)
- Uses "new-york" style variant with neutral base color
- Comprehensive component set including buttons, cards, dialogs, forms, and toasts
- Components located in `client/src/components/ui/`

**Styling System**:
- Tailwind CSS for utility-first styling
- Custom design tokens defined in `client/src/index.css`
- Mobile-first responsive design with Material Design influences
- Inter font family from Google Fonts
- CSS variables for theming with light/dark mode support

**State Management**:
- TanStack Query (React Query) for server state management
- Query client configured with infinite stale time and disabled auto-refetch
- Local component state with React hooks

**Barcode Scanning**: html5-qrcode library for camera-based barcode detection

### Backend Architecture

**Runtime**: Node.js with Express.js server

**API Endpoints**:
- `GET /api/product/:barcode` - Proxies requests to Open Food Facts API to fetch product data
- `GET /api/history` - Retrieves scan history
- `POST /api/history` - Adds scanned product to history

**Request/Response Flow**:
- JSON body parsing with raw body preservation
- Request logging middleware for API routes
- Error handling with appropriate HTTP status codes

**Data Storage**:
- In-memory storage implementation (`MemStorage` class)
- Designed with interface (`IStorage`) for future database integration
- Database schema defined using Drizzle ORM with PostgreSQL dialect
- Schema includes `scan_history` table tracking barcode, product name, brand, image URL, calories, and scan timestamp

### External Dependencies

**Third-Party APIs**:
- **Open Food Facts API**: Primary data source for product nutritional information
  - Endpoint: `https://world.openfoodfacts.org/api/v0/product/{barcode}.json`
  - Returns product details including nutrients, images, categories, and serving sizes
  - Handles product not found scenarios gracefully

**Database**:
- **PostgreSQL** (via Neon serverless): Configured but currently using in-memory storage
  - Connection managed through `@neondatabase/serverless`
  - Drizzle ORM for type-safe database queries and migrations
  - Migration files generated in `/migrations` directory
  - Schema validation using Drizzle-Zod integration

**Camera Access**:
- Browser MediaDevices API accessed through html5-qrcode library
- Requires camera permissions from user
- Environment-facing camera preferred for barcode scanning

**Development Tools**:
- Replit-specific plugins for development environment integration
- Runtime error overlay for debugging
- Development banner and cartographer for enhanced DX

### Key Design Decisions

**Storage Strategy**: Currently uses in-memory storage with interface-based design to allow seamless migration to PostgreSQL without changing application logic. The database schema is already defined and ready for activation when persistence is required.

**API Proxy Pattern**: Backend proxies Open Food Facts API requests rather than direct client calls to centralize error handling, enable potential caching, and protect against API changes.

**Mobile-First Design**: All layouts prioritize mobile viewport with progressive enhancement for larger screens, reflecting the primary use case of camera-based scanning on phones.

**Type Safety**: Full TypeScript implementation with shared types between client and server, Zod validation for runtime type checking, and Drizzle ORM for database type safety.

**Component Reusability**: Extensive use of shadcn/ui component library provides consistent UI patterns while maintaining customization flexibility through Tailwind CSS.