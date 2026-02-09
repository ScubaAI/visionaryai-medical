/**
 * CORS Configuration
 * 
 * Defines allowed origins for API requests.
 * Update this when deploying to production with your actual domain.
 */

const ALLOWED_ORIGINS = [
  // Development
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  
  // Production - Add your actual domain here when deploying
  // 'https://helena-ai-demo.vercel.app',
  // 'https://helena-ai.com',
];

/**
 * Check if an origin is allowed to make API requests
 */
export function isOriginAllowed(origin: string | null): boolean {
  // Allow requests with no origin (server-side, Postman, etc.)
  if (!origin) return true;
  
  return ALLOWED_ORIGINS.includes(origin);
}

/**
 * Get the list of allowed origins for reference
 */
export function getAllowedOrigins(): string[] {
  return [...ALLOWED_ORIGINS];
}
