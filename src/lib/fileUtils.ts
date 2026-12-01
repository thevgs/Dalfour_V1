
/**
 * Utility functions for file handling
 */

/**
 * Validate if a file is an image
 * @param file - The file to check
 * @returns True if the file is an image, false otherwise
 */
export const isImageFile = (file: File): boolean => {
  return file.type.startsWith('image/');
};

/**
 * Format file size to human-readable string
 * @param bytes - The file size in bytes
 * @returns Formatted file size string
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Generate a short human-readable code
 * @param length - The length of the code to generate
 * @returns A unique code string
 */
export const generateShortCode = (length: number = 6): string => {
  // Generate a short, human-readable code of uppercase letters
  // Removed I and O to avoid confusion with 1 and 0
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * letters.length);
    code += letters.charAt(randomIndex);
  }
  
  return code;
};

/**
 * Copy text to clipboard
 * @param text - Text to copy
 * @returns Promise that resolves when copying is done
 */
export const copyToClipboard = (text: string): Promise<void> => {
  return navigator.clipboard.writeText(text);
};
