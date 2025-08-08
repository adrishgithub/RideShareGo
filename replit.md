# RideShare - Smart Transportation Platform

## Overview

RideShare is a modern ride-sharing application that connects riders with drivers for both 2-wheeler and 4-wheeler transportation. The platform provides a comprehensive solution for urban mobility with support for bikes, cars, and premium vehicles. Built as a Progressive Web App (PWA), it offers a native-like experience on mobile devices with offline capabilities and push notifications.

The application features real-time ride matching, GPS tracking, fare calculation, driver ratings, and comprehensive ride management. It's designed with a mobile-first approach using modern web technologies and follows best practices for performance and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React + TypeScript SPA**: The client-side application is built using React 18 with TypeScript for type safety and better developer experience. The application uses a single-page architecture with client-side routing via Wouter for lightweight navigation.

**Component Architecture**: Follows a modular component structure with reusable UI components built using Radix UI primitives and styled with Tailwind CSS. The design system uses shadcn/ui components for consistency and accessibility.

**State Management**: Utilizes TanStack React Query for server state management, providing automatic caching, background updates, and optimistic updates. Local component state is managed with React hooks.

**Styling System**: Implements a design system using Tailwind CSS with custom CSS variables for theming. The styling follows iOS design principles with smooth transitions and native-like interactions.

**Progressive Web App**: Configured as a PWA with service worker for offline capabilities, app manifest for installation, and push notification support for real-time updates.

### Backend Architecture

**Express.js API Server**: RESTful API built with Express.js providing endpoints for user management, ride operations, vehicle management, and driver statistics.

**Memory Storage with Database-Ready Interface**: Currently uses in-memory storage with a well-defined interface (`IStorage`) that can be easily swapped for database implementations. The storage layer abstracts data operations for users, vehicles, rides, and driver statistics.

**Route Organization**: API routes are organized by resource type (users, vehicles, rides) with proper HTTP method mapping and error handling middleware.

**Development Integration**: Vite integration for development with hot module replacement and optimized build process for production deployment.

### Data Storage Solutions

**Schema-First Design**: Uses Drizzle ORM with Zod validation for type-safe database schemas and API validation. The schema defines tables for users, vehicles, rides, and driver statistics with proper relationships.

**PostgreSQL Ready**: Database configuration is set up for PostgreSQL with Neon Database integration, though currently using in-memory storage for development.

**Type Safety**: Generates TypeScript types from database schemas ensuring end-to-end type safety from database to frontend.

### Authentication and Authorization

**Session-Based Setup**: Infrastructure prepared for session-based authentication with PostgreSQL session storage using `connect-pg-simple`.

**User Management**: User system supports different user types (rider, driver, both) with profile management and phone/email verification capabilities.

### Real-Time Features

**Polling-Based Updates**: Implements real-time-like experience using periodic API polling for ride status updates, driver location, and new ride requests.

**Service Worker Integration**: Background processing capabilities for handling ride notifications and updates when the app is not actively in use.

## External Dependencies

### Core Technologies
- **React 18**: Frontend framework with hooks and modern features
- **TypeScript**: Type safety across the entire application
- **Express.js**: Backend API server framework
- **Vite**: Build tool and development server with HMR

### Database & ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database provider
- **Zod**: Schema validation library for API and database types

### UI Framework & Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Unstyled, accessible UI components
- **shadcn/ui**: Component system built on Radix UI
- **Lucide React**: Icon library for consistent iconography

### State Management & Data Fetching
- **TanStack React Query**: Server state management with caching
- **React Hook Form**: Form management with validation
- **Wouter**: Lightweight client-side routing

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer
- **tsx**: TypeScript execution engine for development

### External Services Integration
- **Push Notifications**: Web Push API for real-time notifications
- **Geolocation API**: Browser geolocation for pickup/dropoff locations
- **Service Workers**: Offline functionality and background sync

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development debugging tools