/**
 * Checkout Routes Module
 * 
 * Defines HTTP endpoints for the checkout process.
 * Handles order creation, payment processing simulation, and
 * transaction completion.
 * 
 * Base Path: /api/checkout
 * 
 * Available Endpoints:
 * - POST / - Process checkout with cart and optional discount
 */

import { Router } from "express";
import { checkout } from "../controllers/checkoutController";
import { validate } from "../middlewares/validate";
import { checkoutSchema } from "../validation/schemas";

// Create router instance for checkout operations
const router = Router();

/**
 * Process Checkout
 * POST /
 * 
 * Processes a complete checkout transaction including cart validation,
 * discount application, order creation, and store statistics updates.
 * 
 * Request Body: { userId: string, discountCode?: string }
 * Response: { order: Order }
 */
router.post("/", validate(checkoutSchema), checkout);

export default router;
