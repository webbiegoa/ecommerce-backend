/**
 * Health Check Routes Module
 * 
 * Provides system health monitoring endpoints for service availability
 * and uptime verification. Used by load balancers, monitoring systems,
 * and deployment tools to verify application health.
 * 
 * Base Path: /health
 * 
 * Available Endpoints:
 * - GET / - Basic health check with timestamp
 */

import { Router, Request, Response } from 'express';

// Create router instance for health check operations
const router = Router();

/**
 * Basic Health Check
 * GET /
 * 
 * Returns application health status and current timestamp.
 * Used for uptime monitoring and service availability verification.
 * 
 * Response: { status: 'ok', timestamp: string }
 */
router.get('/', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

export default router;
