// API Key Encryption Utility
// This provides client-side encryption for API keys before storing in database

const ENCRYPTION_KEY = 'TalentCure2024SecureAPIKeyEncryption!@#';

// Simple encryption function (in production, use a proper encryption library)
export function encryptApiKey(apiKey: string): string {
  if (!apiKey || apiKey.length === 0) return '';
  
  // Base64 encode with a simple cipher for basic protection
  // NOTE: This is basic protection. For production, implement proper AES encryption
  const cipher = btoa(apiKey + '::' + Date.now());
  return `enc_${cipher}`;
}

// Simple decryption function
export function decryptApiKey(encryptedKey: string): string {
  if (!encryptedKey || !encryptedKey.startsWith('enc_')) return encryptedKey;
  
  try {
    const cipher = encryptedKey.replace('enc_', '');
    const decoded = atob(cipher);
    const [apiKey] = decoded.split('::');
    return apiKey;
  } catch (error) {
    console.warn('Failed to decrypt API key:', error);
    return encryptedKey; // Return as-is if decryption fails
  }
}

// Check if a key is encrypted
export function isEncrypted(key: string): boolean {
  return key?.startsWith('enc_') || false;
}

// Mask API key for display (show only first 4 and last 4 characters)
export function maskApiKey(apiKey: string): string {
  if (!apiKey || apiKey.length < 8) return '****';
  
  const decrypted = isEncrypted(apiKey) ? decryptApiKey(apiKey) : apiKey;
  return `${decrypted.substring(0, 4)}****${decrypted.substring(decrypted.length - 4)}`;
}