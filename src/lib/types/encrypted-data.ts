/**
 * Encrypted data type definition
 */

export interface EncryptedData {
  iv: Uint8Array;
  ciphertext: Uint8Array;
}
