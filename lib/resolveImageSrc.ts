/**
 * Shared image URL normalization & fallback helper.
 * Ensures stale Vite-era CMS paths, dead Cloudinary clouds, or empty strings
 * never render broken <img> elements.
 */

const DEAD_CLOUDINARY_HOST = 'res.cloudinary.com/dmbzcxslt';
const VITE_HASH_RE = /^\/assets\/.+-[A-Za-z0-9_]{6,}\.(jpg|jpeg|png|gif|webp|svg)$/i;

export function sanitizeImageSrc(value: unknown, fallback = '/placeholder.svg'): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;

  if (trimmed.includes(DEAD_CLOUDINARY_HOST)) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('//') || trimmed.startsWith('data:')) {
    return trimmed;
  }

  if (trimmed.startsWith('/src/assets/')) {
    return trimmed.replace('/src/assets/', '/assets/');
  }
  if (trimmed.startsWith('src/assets/')) {
    return '/' + trimmed.replace('src/assets/', 'assets/');
  }

  if (VITE_HASH_RE.test(trimmed)) {
    return fallback;
  }

  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  return fallback;
}

export function filterValidGalleryImages<T extends { src?: string; alt?: string }>(
  images: T[] | undefined | null
): Array<{ src: string; alt: string }> {
  if (!Array.isArray(images)) return [];
  const out: Array<{ src: string; alt: string }> = [];
  for (const img of images) {
    if (!img || typeof img.src !== 'string') continue;
    const cleaned = sanitizeImageSrc(img.src, '');
    if (cleaned) {
      out.push({ src: cleaned, alt: img.alt || 'Summit Portable Building' });
    }
  }
  return out;
}
