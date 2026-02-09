/**
 * Encryption utilities placeholder
 * Encryption is no longer used - kept for backward compatibility
 */

// Placeholder types for encryption
export const medicalEncryptor = {
  async deriveKeyFromPassphrase(_passphrase: string, _salt: Uint8Array): Promise<CryptoKey> {
    return await crypto.subtle.generateKey(
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  },

  async encrypt(_data: unknown, _key: CryptoKey): Promise<{ iv: Uint8Array; ciphertext: Uint8Array }> {
    return { iv: new Uint8Array(12), ciphertext: new Uint8Array(0) };
  },

  async decrypt(_encrypted: { iv: Uint8Array; ciphertext: Uint8Array }, _key: CryptoKey): Promise<unknown> {
    return null;
  }
};
