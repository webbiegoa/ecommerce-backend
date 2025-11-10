import { Request, Response, NextFunction } from "express";

interface HttpError extends Error {
  statusCode?: number;
}

/**
 * Error Handler Middleware
 * 
 * Catches errors from previous middleware and formats a JSON response with error details.
 * 
 * @param err - Error object from previous middleware
 * @param _req - Express Request object (not used)
 * @param res - Express Response object for sending error response
 * @param _next - Express NextFunction (not used)
 */
export const errorHandler = (
  err: HttpError,
  _req: Request,
  res: Response,
  _next?: NextFunction
): void => {
  void _next;
  const statusCode =
    typeof err.statusCode === "number" && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  // Environment flag
  const isDev = process.env.NODE_ENV === "development";

  // Log details safely
  if (isDev) {
    console.error("Error stack:", err.stack || err.message);
  } else {
    console.error("Error:", err.message);
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? "Internal Server Error"
        : err.message || "Request failed",
    error: isDev ? err.stack || err.message : undefined,
    timestamp: new Date().toISOString(),
  });
};
