/**
 * Admin Authentication Utility
 *
 * SECURITY WARNING:
 * This is a DEVELOPMENT-ONLY authentication system.
 * DO NOT use in production without proper authentication.
 *
 * For production, implement:
 * - NextAuth.js with GitHub OAuth
 * - Auth0 or similar service
 * - Proper session management
 * - CSRF protection
 */

/**
 * Check if the current environment allows admin access
 *
 * @returns true if admin access is authorized
 */
export function isAuthorized(): boolean {
  // DEVELOPMENT ONLY: Allow access in development mode
  if (process.env.NODE_ENV === 'development') {
    return true;
  }

  // Production check (implement proper auth here)
  // Example: Check for admin password in environment variable
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminPassword && adminPassword.length > 0) {
    // In a real implementation, you'd validate against a session/token
    // This is just a placeholder for future implementation
    return false;
  }

  return false;
}

/**
 * Get authorization status with warning message
 *
 * @returns object with authorization status and optional warning
 */
export function getAuthStatus(): {
  authorized: boolean;
  warning?: string;
} {
  const authorized = isAuthorized();

  if (authorized && process.env.NODE_ENV === 'development') {
    return {
      authorized: true,
      warning: 'Development mode: Admin access is enabled. This will be disabled in production.',
    };
  }

  if (!authorized) {
    return {
      authorized: false,
      warning: 'Admin access requires authentication. Please configure authentication for production use.',
    };
  }

  return { authorized };
}

/**
 * Throw error if not authorized
 * Use in Server Actions and API routes
 */
export function requireAuth(): void {
  if (!isAuthorized()) {
    throw new Error('Unauthorized: Admin access required');
  }
}
