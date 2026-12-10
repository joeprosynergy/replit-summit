import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Normalizes image URLs to absolute paths.
 * - Returns absolute URLs (http/https/data:) unchanged
 * - Converts relative paths to absolute paths from root
 * - Returns placeholder for empty/invalid URLs
 */
export function normalizeImageUrl(url: string | undefined | null, fallback?: string): string {
  const fb = fallback || '/placeholder.svg';
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return fb;
  }
  
  const trimmed = url.trim();

  // Reject legacy dead Cloudinary cloud
  if (trimmed.includes('res.cloudinary.com/dmbzcxslt')) {
    return fb;
  }
  
  // Already absolute - return as-is
  if (trimmed.startsWith('http://') || 
      trimmed.startsWith('https://') || 
      trimmed.startsWith('data:') ||
      trimmed.startsWith('//')) {
    return trimmed;
  }

  // Normalize legacy Vite /src/assets/ paths
  if (trimmed.startsWith('/src/assets/')) {
    return trimmed.replace('/src/assets/', '/assets/');
  }
  if (trimmed.startsWith('src/assets/')) {
    return '/' + trimmed.replace('src/assets/', 'assets/');
  }

  // Reject Vite hashed asset paths
  if (trimmed.startsWith('/assets/') && /-[A-Za-z0-9_]{6,}\.(jpg|jpeg|png|gif|webp|svg)$/i.test(trimmed)) {
    return fb;
  }
  
  // Ensure relative paths start from root
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  
  // Convert relative path to absolute from root
  return '/' + trimmed;
}
