/**
 * JWT Utilities
 * 
 * Simple JWT implementation for demo purposes
 * In production, use libraries like jsonwebtoken or jose
 */

export interface JWTPayload {
  userId: number;
  email: string;
  role?: string;
}

// Simple base64 encoding for demo (NOT for production!)
function base64Encode(str: string): string {
  return Buffer.from(str).toString('base64url');
}

function base64Decode(str: string): string {
  return Buffer.from(str, 'base64url').toString();
}

/**
 * Generate a JWT token
 */
export function generateToken(payload: JWTPayload, secret: string = 'demo-secret'): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const encodedHeader = base64Encode(JSON.stringify(header));
  const encodedPayload = base64Encode(JSON.stringify(payload));
  const signature = base64Encode(`${encodedHeader}.${encodedPayload}.${secret}`);
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

/**
 * Verify and decode a JWT token
 */
export function verifyToken(token: string, secret: string = 'demo-secret'): JWTPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const [header, payload, signature] = parts;
    const expectedSignature = base64Encode(`${header}.${payload}.${secret}`);
    
    if (signature !== expectedSignature) return null;
    
    const decoded = JSON.parse(base64Decode(payload));
    return decoded as JWTPayload;
  } catch (error) {
    return null;
  }
}

/**
 * Hash password (simple demo - use bcrypt in production!)
 */
export function hashPassword(password: string): string {
  // In production, use bcrypt or argon2
  return Buffer.from(password).toString('base64');
}

/**
 * Compare password with hash
 */
export function comparePassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}
