/**
 * Express Application Configuration
 * 
 * This module sets up the main Express application with all middleware,
 * route configurations, and global error handling for the e-commerce API.
 * 
 * Key Features:
 * - CORS configuration for frontend integration
 * - JSON body parsing
 * - HTTP request logging with Morgan
 * - Static file serving for product images
 * - Modular route organization
 * - Global error handling
 * - 404 fallback route
 */

import express, { Application, Request, Response } from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import healthRouter from './routes/health.routes';
import { errorHandler } from './middlewares/errorHandler';
import cartRoutes from "./routes/cartRoutes";
import checkoutRoutes from "./routes/checkoutRoutes";
import adminRoutes from "./routes/adminRoutes";
import itemsRoutes from "./routes/itemsRoutes";
import cors from "cors";
import path from "path";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

// CORS configuration - allows requests from specified frontend origins
const allowedOrigins = ["http://localhost:5173"];

// Load environment variables from .env file
dotenv.config();

// Initialize Express application
const app: Application = express();

/**
 * Core Middleware Stack
 * 
 * Applied in order:
 * 1. JSON body parsing for request bodies
 * 2. HTTP request logging in development format
 * 3. CORS handling for cross-origin requests
 * 4. Static file serving for product images
 */

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" } // allow images from other origins
  })
);

// Rate Limiting - Prevents abuse by limiting requests per IP
const limiter = rateLimit({
    windowMs: 60_000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false
  });
app.use(limiter);

// Parse JSON request bodies
app.use(express.json());

// HTTP request logger - 'dev' format provides colored, concise output
app.use(morgan('dev'));

/**
 * CORS Configuration
 * 
 * Allows cross-origin requests from specified origins with full CRUD operations
 * Supports credentials for potential authentication headers
 */
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true, // Enables cookies and authorization headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

/**
 * Static File Serving
 * 
 * Serves product images from the src/public/images directory
 * Accessible via /images/* URL path
 */
app.use("/images", express.static(path.join(process.cwd(), "src/public/images")));

/**
 * API Route Mounting
 * 
 * Organized by functional domain:
 * - Health checks: /health
 * - Cart operations: /api/cart
 * - Checkout process: /api/checkout
 * - Admin functions: /api/admin
 * - Product items: /api/items
 */
app.use('/health', healthRouter);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/items", itemsRoutes);

/**
 * 404 Fallback Route
 * 
 * Catches all unmatched routes and returns a 404 error
 * Applied after all other routes to ensure proper 404 handling
 */
app.use((_req: Request, res: Response) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

/**
 * Global Error Handler
 * 
 * Must be the last middleware in the stack
 * Catches all errors thrown by route handlers and middleware
 */
app.use(errorHandler);

export default app;
