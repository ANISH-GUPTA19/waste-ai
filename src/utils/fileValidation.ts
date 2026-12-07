export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const;
export const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'] as const;
export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): FileValidationResult {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  const normalizedType = file.type.toLowerCase();
  const normalizedName = file.name.toLowerCase();
  const hasAllowedType = ALLOWED_IMAGE_TYPES.includes(
    normalizedType as (typeof ALLOWED_IMAGE_TYPES)[number]
  );
  const hasAllowedExtension = ALLOWED_IMAGE_EXTENSIONS.some((ext) =>
    normalizedName.endsWith(ext)
  );

  // Some browsers/drag-and-drop sources omit MIME type; allow known image extensions only when type is empty
  const validFormat = hasAllowedType || (normalizedType === '' && hasAllowedExtension);

  if (!validFormat) {
    return {
      valid: false,
      error: 'Unsupported file type. Please upload a JPG, PNG, or WebP photograph.',
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'The selected file appears to be empty.' };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'File is too large. Please upload an image under 10 MB.',
    };
  }

  return { valid: true };
}

/**
 * Generates a small compressed thumbnail data URL (max 160px) for optional local scan history.
 */
export function createCompactThumbnail(img: HTMLImageElement, maxDim = 160): string | undefined {
  try {
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.65);
  } catch {
    return undefined;
  }
}
