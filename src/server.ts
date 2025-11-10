/**
 * Server Entry Point
 * 
 * This module initializes and starts the Express server.
 * It imports the configured Express application and starts listening
 * on the specified port with appropriate startup logging.
 * 
 * Startup Information:
 * - Server port number
 * - Discount generation frequency (every Nth order)
 * - Configuration loaded from environment variables
 */

import app from './app';
import { config } from "./config/config";

// Extract port from configuration
const PORT = config.port;

/**
 * Start the Express Server
 * 
 * Binds the application to the specified port and logs:
 * - Server startup confirmation
 * - Current discount generation configuration
 * 
 * The server will continue running until manually stopped
 */
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🔢 Discount code generated every ${config.nthOrder}th order`);
});