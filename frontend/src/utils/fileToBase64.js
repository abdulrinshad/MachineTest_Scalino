const DEFAULT_MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Converts a File object into Base64 payload fields compatible with Swagger models.
 * @param {File} file
 * @param {{ maxSizeBytes?: number, allowedTypes?: string[] }} options
 * @returns {Promise<{ dataUrl: string, base64: string, fileName: string, mimeType: string, size: number }>}
 */
export function fileToBase64(
  file,
  {
    maxSizeBytes = DEFAULT_MAX_SIZE_BYTES,
    allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  } = {}
) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }

    if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
      reject(new Error('Unsupported image format. Please choose JPG, PNG, WEBP, or GIF.'));
      return;
    }

    if (file.size > maxSizeBytes) {
      const maxMb = (maxSizeBytes / (1024 * 1024)).toFixed(1);
      reject(new Error(`Image size must be ${maxMb} MB or smaller.`));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = dataUrl.indexOf(',');
      const base64 = commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;

      resolve({
        dataUrl,
        base64,
        fileName: file.name,
        mimeType: file.type,
        size: file.size,
      });
    };
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });
}
