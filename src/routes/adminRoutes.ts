/**
 * Admin Routes Module
 * 
 * Defines HTTP endpoints for administrative operations.
 * Provides functionality for discount code generation and
 * store statistics retrieval.
 * 
 * Base Path: /api/admin
 * 
 * Available Endpoints:
 * - POST /discounts/generate - Generate new discount code
 * - GET /stats - Retrieve store statistics
 */

import { Router } from "express";
import { generateDiscountCode, getStats, resetAll } from "../controllers/admin/adminController";

// Create router instance for admin operations
const router = Router();

/**
 * Generate Discount Code
 * POST /discounts/generate
 * 
 * Creates a new discount code based on order frequency rules.
 * Response includes generated code details or qualification status.
 */
router.post("/discounts/generate", generateDiscountCode);

/**
 * Get Store Statistics
 * GET /stats
 * 
 * Retrieves comprehensive store statistics including:
 * - Total items sold
 * - Total revenue
 * - Total discount given
 * - Order and discount code counts
 */
router.get("/stats", getStats);

/**
 * Reset All Data
 * POST /api/admin/reset
 * 
 * Resets all store data, including carts, orders, and discount codes.
 * Primarily used for testing and development purposes.
 */
router.post("/reset", resetAll);

export default router;