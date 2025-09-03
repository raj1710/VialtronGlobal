# Vialtron Import-Export Business Website

## Overview

This is a modern, responsive website for Vialtron, an import-export business providing comprehensive trade solutions. The application features a full-stack architecture with a React frontend built using TypeScript, shadcn/ui components, and Tailwind CSS, paired with an Express.js backend using Drizzle ORM for database management. The system includes content management capabilities for administrators to manage website content including services, blog posts, banners, and testimonials.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components providing a consistent design system
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Routing**: Wouter for client-side navigation
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Analytics**: Google Analytics integration with custom tracking hooks

### Backend Architecture
- **Server**: Express.js with TypeScript
- **API Design**: RESTful endpoints for content management and authentication
- **Authentication**: JWT-based authentication with HTTP-only cookies
- **Password Security**: bcrypt for password hashing
- **Session Management**: Express sessions with PostgreSQL storage

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Provider**: Neon Database for managed PostgreSQL hosting
- **Schema Management**: Drizzle migrations for database version control
- **Entity Models**: Users, banners, services, blogs, and testimonials

### Content Management System
- **Admin Authentication**: Secure login system for content administrators
- **CRUD Operations**: Full create, read, update, delete functionality for all content types
- **Content Types**: 
  - Banners (hero section content)
  - Services (business offerings)
  - Blog posts (with slug-based routing)
  - Testimonials (client feedback)
- **Visibility Controls**: Toggle visibility for all content types

### SEO and Performance
- **SEO Optimization**: Custom SEO head component with meta tags
- **Performance**: Vite for fast development and optimized production builds
- **Image Optimization**: Responsive images with fallbacks
- **Loading States**: Custom loading spinners and error boundaries

### Development Environment
- **Hot Reloading**: Vite development server with HMR
- **Error Handling**: Runtime error overlay for development
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Clean import paths with @ prefixes

## External Dependencies

### Database and ORM
- **@neondatabase/serverless**: Neon PostgreSQL database driver
- **drizzle-orm**: Type-safe SQL query builder and ORM
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **@radix-ui/***: Headless UI primitives for accessible components
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant utilities
- **lucide-react**: Icon library for consistent iconography

### Authentication and Security
- **bcrypt**: Password hashing library
- **jsonwebtoken**: JWT token generation and verification
- **cookie-parser**: Cookie parsing middleware

### State Management and API
- **@tanstack/react-query**: Server state management and caching
- **@hookform/resolvers**: Form validation resolver for React Hook Form
- **zod**: Schema validation and type inference

### Development Tools
- **vite**: Fast build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **tsx**: TypeScript execution for Node.js development

### Additional Libraries
- **wouter**: Lightweight React router
- **date-fns**: Date manipulation and formatting
- **cmdk**: Command menu component
- **nanoid**: Unique ID generation