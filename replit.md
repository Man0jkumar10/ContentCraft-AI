# Overview

ContentCraft AI is a full-stack web application that repurposes content across multiple social media platforms using AI. The application allows users to input content through text, file uploads, or URLs, and generates platform-specific content for Instagram, LinkedIn, Twitter, YouTube, and email marketing. Built with React frontend, Express.js backend, and powered by OpenAI's GPT-4o model for content generation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for type safety and modern JavaScript features
- **API Design**: RESTful API with JSON responses and comprehensive error handling
- **File Upload**: Multer middleware for handling multipart/form-data with 10MB file size limits
- **Content Processing**: Dedicated service layer for AI-powered content generation

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema**: Centralized schema definition in shared directory for type consistency
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Fallback Storage**: In-memory storage implementation for development and testing

## AI Integration
- **Provider**: Google Gemini API using Gemini-2.5-pro model for content generation
- **Processing**: Structured JSON output with platform-specific content generation
- **Validation**: Zod schemas for request/response validation and type safety
- **Error Handling**: Graceful fallbacks and comprehensive error messages

## Authentication & Security
- **Session Management**: Express sessions with PostgreSQL session store
- **File Security**: Memory-based file storage with size limits and type validation
- **Environment Variables**: Secure configuration management for API keys and database credentials

## Build & Development
- **Development**: Hot module replacement with Vite dev server
- **Production Build**: Optimized client bundle with server-side rendering capability
- **Type Checking**: TypeScript compilation with strict mode enabled
- **Code Quality**: ESM modules with path aliases for clean imports

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod resolvers
- **Build Tools**: Vite with React plugin, TypeScript compiler, PostCSS with Tailwind CSS
- **UI Components**: Radix UI component primitives, Shadcn/ui component library
- **Icons**: Lucide React icon library for consistent iconography

## Backend Services
- **Database**: Neon Database (serverless PostgreSQL), Drizzle ORM with PostgreSQL dialect
- **AI Service**: Google Gemini API for Gemini-2.5-pro model access and content generation
- **Session Store**: Connect-pg-simple for PostgreSQL-backed session management

## Development Tools
- **Type Safety**: Zod for runtime validation, Drizzle-Zod for database schema validation
- **File Handling**: Multer for multipart form data processing
- **Utilities**: Class-variance-authority for component variants, clsx for conditional classes
- **Date Handling**: date-fns for date manipulation and formatting

## Cloud & Deployment
- **Database Hosting**: Neon Database serverless PostgreSQL
- **Environment**: Replit deployment platform with custom plugins
- **Asset Management**: Vite asset handling with public directory serving