/**
 * Application Configuration Module
 * 
 * Centralized configuration management for the e-commerce API.
 * Loads environment variables with sensible defaults and provides
 * type-safe access to configuration values throughout the application.
 * 
 * Environment Variables:
 * - PORT: Server port number (default: 4000)
 * - NTH_ORDER: Frequency of discount code generation (default: 3)
 * - DISCOUNT_PCT: Percentage discount for generated codes (default: 10)
 * 
 * All values are parsed to integers with fallback defaults to ensure
 * the application can start even with missing configuration.
 */

import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

/**
 * Centralized configuration object with environment variable fallbacks
 * 
 * @property {number} port - Server port number for HTTP listener
 * @property {number} nthOrder - Generate discount code every Nth order (0 to disable)
 * @property {number} discountPct - Percentage discount for generated codes (0-100)
 */
export const config = {
  port: parseInt(process.env.PORT || "4000", 10),
  nthOrder: parseInt(process.env.NTH_ORDER || "3", 10),
  discountPct: parseInt(process.env.DISCOUNT_PCT || "10", 10),
};
