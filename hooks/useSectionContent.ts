"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { getBackendClient, isBackendAvailable } from '@/lib/backendClient';
import { toast } from 'sonner';

export interface SectionContent {
  [key: string]: string | number | boolean | string[] | Record<string, unknown>;
}

/**
 * Checks if a value is a valid image URL (not a bare filename).
 * 
 * The problem: CMS may store bare filenames like "greenhouse-1.jpg" which,
 * when rendered on /styles/greenhouse, resolve to /styles/greenhouse/greenhouse-1.jpg
 * and return 404s.
 * 
 * Valid (has path context):
 * - Full URLs: https://cdn.example.com/image.jpg
 * - Data URIs: data:image/png;base64,...
 * - Absolute paths: /images/foo.jpg, /cms/uploads/bar.png
 * 
 * Invalid (bare filenames - no path context):
 * - greenhouse.jpg
 * - my-image.png  
 * - image_123.webp
 */
function isValidImageUrl(value: unknown): boolean {
  if (typeof value !== 'string' || !value.trim()) {
    return false;
  }
  
  const trimmed = value.trim();
  
  // Full URLs - validate to avoid same-origin HTML routes
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('//')) {
    try {
      const url = new URL(trimmed.startsWith('//') ? `https:${trimmed}` : trimmed);
      const pathname = url.pathname || '';
      const isCloudinary = url.hostname.includes('res.cloudinary.com');
      const isStaticAsset = pathname.includes('/assets/') || pathname.includes('/uploads/');
      // If same-origin and not clearly an asset folder, reject (prevents /greenhouse-1.jpg routing to HTML)
      if (typeof window !== 'undefined' && url.origin === window.location.origin && !isStaticAsset) {
        console.warn(`[CMS] Rejecting same-origin image without asset path: "${trimmed}"`);
        return false;
      }
      return isCloudinary || isStaticAsset || url.origin !== (typeof window !== 'undefined' ? window.location.origin : '');
    } catch {
      return false;
    }
  }
  
  // Data URIs - always valid
  if (trimmed.startsWith('data:')) {
    return true;
  }
  
  // REJECT: Vite-style /src/assets/ paths - Next.js serves from /public/, not /src/
  if (trimmed.startsWith('/src/') || trimmed.startsWith('src/')) {
    return false;
  }
  
  // REJECT: Vite production hashed paths (contain hash like -CanACH_M)
  const isHashedPath = trimmed.startsWith('/assets/') && /-[A-Za-z0-9_]{6,}\.(jpg|jpeg|png|gif|webp|svg)$/i.test(trimmed);
  if (isHashedPath) {
    return false;
  }
  
  // Absolute paths (start with /) - only valid when they include a folder segment AND look like assets/uploads
  if (trimmed.startsWith('/')) {
    const hasFolderSegment = trimmed.indexOf('/', 1) !== -1;
    const isStaticAsset = trimmed.includes('/assets/') || trimmed.includes('/uploads/');
    if (hasFolderSegment && isStaticAsset) {
      return true;
    }
    return false;
  }
  
  // Everything else is a bare filename or relative path without context - invalid
  // Examples: "greenhouse.jpg", "images/foo.jpg", "../bar.png"
  return false;
}

/**
 * Fix a Vite-era image URL to work in Next.js. Returns null if unfixable.
 */
function fixImageUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  // Already valid
  if (isValidImageUrl(trimmed)) return trimmed;
  // Vite source path: /src/assets/foo.jpg → /assets/foo.jpg
  if (trimmed.startsWith('/src/assets/')) return trimmed.replace('/src/assets/', '/assets/');
  if (trimmed.startsWith('src/assets/')) return '/' + trimmed.replace('src/assets/', 'assets/');
  return null;
}

/**
 * Checks if a field key represents an image URL field.
 * Matches common image field naming patterns but EXCLUDES alt text fields and icon name fields.
 */
function isImageField(key: string): boolean {
  const lowerKey = key.toLowerCase();
  
  // EXCLUDE alt text fields - these contain descriptions, not URLs
  if (lowerKey.endsWith('alt')) {
    return false;
  }
  
  // EXCLUDE simple "icon" fields - these typically contain icon names (e.g., "truck", "shield")
  // not image URLs. Only treat as image field if it's a compound name like "iconImage" or "iconUrl"
  if (lowerKey === 'icon') {
    return false;
  }
  
  return lowerKey === 'image' ||
         lowerKey === 'src' ||
         lowerKey === 'url' ||
         lowerKey.endsWith('image') ||
         lowerKey.endsWith('images') ||
         lowerKey.endsWith('img') ||
         lowerKey.endsWith('src') ||
         lowerKey.endsWith('url') ||
         lowerKey.endsWith('photo') ||
         lowerKey.endsWith('picture') ||
         lowerKey.endsWith('background') ||
         lowerKey.endsWith('thumbnail') ||
         lowerKey.endsWith('avatar') ||
         lowerKey.endsWith('logo') ||
         lowerKey.endsWith('iconimage') ||
         lowerKey.endsWith('iconurl') ||
         lowerKey.endsWith('iconsrc') ||
         (lowerKey.includes('image') && !lowerKey.includes('alt')) ||
         (lowerKey.includes('photo') && !lowerKey.includes('alt'));
}

/**
 * CMS-safe merge: Only override defaults when CMS provides a meaningful (non-empty) value.
 * Treats "", null, undefined as "unset" - these do NOT override defaults.
 * For image fields: Treats relative filenames as invalid and falls back to defaults.
 * Supports nested objects and arrays.
 */
function deepMergeWithDefaults<T>(defaults: T, cmsData: Partial<T>): T {
  if (!cmsData || typeof cmsData !== 'object') {
    return defaults;
  }
  
  const result = { ...defaults } as Record<string, unknown>;
  
  for (const key of Object.keys(cmsData)) {
    const cmsValue = (cmsData as Record<string, unknown>)[key];
    const defaultValue = (defaults as Record<string, unknown>)[key];
    
    // Check if CMS value is "unset" (empty/null/undefined)
    const isUnset = cmsValue === null || 
                    cmsValue === undefined || 
                    cmsValue === '';
    
    if (isUnset) {
      // CMS value is empty - keep default
      continue;
    }
    
    // IMAGE URL NORMALIZATION: For image fields, fix Vite paths or fall back to default
    if (isImageField(key) && typeof cmsValue === 'string') {
      const fixed = fixImageUrl(cmsValue);
      if (fixed) {
        result[key] = fixed;
      }
      // else: keep default (skip this CMS value)
      continue;
    }
    
    // Handle arrays: merge items recursively if they're objects
    if (Array.isArray(cmsValue) && Array.isArray(defaultValue)) {
      const isImageArray = isImageField(key);
      const merged = cmsValue.map((cmsItem, index) => {
        const defaultItem = defaultValue[index];
        if (cmsItem && typeof cmsItem === 'object' && !Array.isArray(cmsItem) &&
            defaultItem && typeof defaultItem === 'object' && !Array.isArray(defaultItem)) {
          return deepMergeWithDefaults(defaultItem, cmsItem);
        }
        // For primitive arrays or non-matching types, check if item is empty
        if (cmsItem === null || cmsItem === undefined || cmsItem === '') {
          return defaultItem;
        }
        // For image arrays (e.g., galleryImages), fix or fall back to default
        if (isImageArray && typeof cmsItem === 'string') {
          const fixed = fixImageUrl(cmsItem);
          if (fixed) return fixed;
          return defaultItem;
        }
        return cmsItem;
      });

      // Filter out undefined entries (from CMS arrays longer than defaults with invalid URLs)
      const filtered = merged.filter((item) => item !== undefined);

      // Treat empty/invalid arrays as "unset" so we keep defaults
      if (filtered.length === 0) {
        console.warn(`[CMS] Array fallback to defaults for ${key}: empty or invalid entries`);
        result[key] = defaultValue;
        continue;
      }

      // If CMS provides fewer items than defaults, append remaining defaults
      if (filtered.length < defaultValue.length) {
        console.warn(`[CMS] Array shorter than defaults for ${key}: filling with defaults`);
        result[key] = [...filtered, ...defaultValue.slice(filtered.length)];
        continue;
      }

      result[key] = filtered;
      continue;
    }
    
    // Handle nested objects
    if (cmsValue && typeof cmsValue === 'object' && !Array.isArray(cmsValue) &&
        defaultValue && typeof defaultValue === 'object' && !Array.isArray(defaultValue)) {
      result[key] = deepMergeWithDefaults(defaultValue, cmsValue);
      continue;
    }
    
    // CMS has a meaningful value - use it
    result[key] = cmsValue;
  }
  
  return result as T;
}

export interface PageMetadata {
  pageId: string | null;
  layoutConfig: Record<string, any> | null;
  isCanonical: boolean;
}

export interface UseSectionContentOptions<T extends SectionContent> {
  /** Pre-fetched SSR content; merged with defaults so non-admin visitors skip client refetches. */
  initialContent?: Partial<T> | null;
  /** Skip client-side Supabase fetches (used for public visitors when SSR content is already provided). */
  skipClientFetch?: boolean;
  /** Whether admin inline edit mode is active. */
  isEditMode?: boolean;
}

export function useSectionContent<T extends SectionContent>(
  pageSlug: string,
  sectionName: string,
  defaultContent: T,
  options?: UseSectionContentOptions<T>
) {
  const skipClientFetch = Boolean(options?.skipClientFetch);
  const initialResolved = useMemo(
    () =>
      options?.initialContent
        ? deepMergeWithDefaults(defaultContent, options.initialContent)
        : defaultContent,
    [defaultContent, options?.initialContent]
  );

  // Lifecycle guard: ensures client-fetched merged content is set at most once per section lifecycle
  const hasResolvedRef = useRef(false);
  // Stable baseline content ref - holds the resolved content without causing re-renders
  const baselineContentRef = useRef<T>(initialResolved);
  // Track current section identity to reset on navigation
  const sectionIdentityRef = useRef(`${pageSlug}/${sectionName}`);

  const [editedContent, setEditedContent] = useState<T>(initialResolved);
  const [isLoading, setIsLoading] = useState(!skipClientFetch);
  const [isSaving, setIsSaving] = useState(false);
  const [pageMetadata, setPageMetadata] = useState<PageMetadata>({
    pageId: null,
    layoutConfig: null,
    isCanonical: false,
  });
  // Version counter to force hasChanges recalculation after save
  const [baselineVersion, setBaselineVersion] = useState(0);

  // Reset lifecycle state when section identity changes (navigation)
  const currentIdentity = `${pageSlug}/${sectionName}`;
  if (sectionIdentityRef.current !== currentIdentity) {
    sectionIdentityRef.current = currentIdentity;
    hasResolvedRef.current = false;
    baselineContentRef.current = initialResolved;
  }

  useEffect(() => {
    // Public visitors with SSR initialContent do not need redundant client Supabase queries.
    // Leave hasResolvedRef false so if isAdmin becomes true after auth hydration, live CMS + pageMetadata still loads.
    if (skipClientFetch) {
      setIsLoading(false);
      return;
    }

    const fetchContent = async () => {
      // LIFECYCLE GUARD: If already resolved, do not re-fetch or re-merge
      if (hasResolvedRef.current) {
        return;
      }

      if (!isBackendAvailable()) {
        // Mark resolved with defaults
        hasResolvedRef.current = true;
        baselineContentRef.current = defaultContent;
        setIsLoading(false);
        return;
      }

      const client = getBackendClient();
      if (!client) {
        // Mark resolved with defaults
        hasResolvedRef.current = true;
        baselineContentRef.current = defaultContent;
        setIsLoading(false);
        return;
      }

      let pageData = null;
      let pageError = null;
      let pageStatus = 0;
      
      try {
        const pageResult = await (client as any)
          .from('page_content')
          .select('id, layout_config, is_canonical')
          .eq('slug', pageSlug)
          .maybeSingle();
        pageData = pageResult.data;
        pageError = pageResult.error;
        pageStatus = pageResult.status || 0;
      } catch (e: any) {
        console.log(`[useSectionContent] CMS exception for ${pageSlug}/${sectionName}: ${e.message}`);
        hasResolvedRef.current = true;
        baselineContentRef.current = defaultContent;
        setEditedContent(defaultContent);
        setIsLoading(false);
        return;
      }

      // CMS ACTIVATION GATE: CMS data may ONLY be used when ALL conditions are true:
      // 1. status === 200 (explicit success - NOT just "not an error")
      // 2. data !== null (actual data returned)
      // 3. No error object
      const pageSuccess = pageStatus === 200 && pageData !== null && !pageError;
      
      console.log("[CMS DECISION] page_content", {
        status: pageStatus,
        hasData: !!pageData,
        hasError: !!pageError,
        cmsFirstActivated: pageSuccess,
        source: pageSuccess ? "CMS" : "DEFAULTS"
      });
      
      if (!pageSuccess) {
        // CMS unavailable or not successful - use defaults, NO merge
        hasResolvedRef.current = true;
        baselineContentRef.current = defaultContent;
        setEditedContent(defaultContent);
        setIsLoading(false);
        return;
      }

      const pageId = pageData.id || null;
      const layoutConfig = pageData.layout_config || null;
      const isCanonical = pageData.is_canonical || false;

      setPageMetadata({ pageId, layoutConfig, isCanonical });

      let data = null;
      let error = null;
      let sectionStatus = 0;

      if (pageId) {
        const result = await (client as any)
          .from('section_content')
          .select('id, content, page_id')
          .eq('page_id', pageId)
          .eq('section_name', sectionName)
          .order('updated_at', { ascending: false, nullsFirst: false })
          .limit(1)
          .maybeSingle();
        data = result.data;
        error = result.error;
        sectionStatus = result.status || 0;
      }

      // Section query success gate - same strict check
      const sectionQuerySuccess = sectionStatus === 200;
      
      // If first query didn't find data (status could be 200 with null data), try fallback
      if (!data && !error) {
        const result = await (client as any)
          .from('section_content')
          .select('id, content, page_id')
          .eq('page_slug', pageSlug)
          .eq('section_name', sectionName)
          .order('updated_at', { ascending: false, nullsFirst: false })
          .order('created_at', { ascending: false, nullsFirst: false })
          .limit(1)
          .maybeSingle();
        data = result.data;
        error = result.error;
        sectionStatus = result.status || 0;
      }

      // CMS SECTION ACTIVATION GATE: Require status === 200, data present, no error
      const sectionSuccess = sectionStatus === 200 && data !== null && data.content && !error;
      
      console.log("[CMS DECISION] section_content", {
        status: sectionStatus,
        hasData: !!data,
        hasContent: !!(data?.content),
        hasError: !!error,
        cmsFirstActivated: sectionSuccess,
        source: sectionSuccess ? "CMS" : "DEFAULTS"
      });
      
      if (!sectionSuccess) {
        // CMS section unavailable - use defaults, NO merge, NO "Resolved" log
        hasResolvedRef.current = true;
        baselineContentRef.current = defaultContent;
        setEditedContent(defaultContent);
        setIsLoading(false);
        return;
      }

      // Diagnostic guards for economy-shed-working-copy ONLY
      if (pageSlug === 'economy-shed-working-copy') {
        const isLayoutConfigMissing = !layoutConfig || 
          (typeof layoutConfig === 'object' && Object.keys(layoutConfig).length === 0);
        
        if (isLayoutConfigMissing) {
          throw new Error('Page is not canonical: layout_config missing');
        }
        
        if (!data || !data.content) {
          throw new Error('Page is not canonical: no sections found');
        }

        // Check section content completeness
        const sectionContent = data.content as Record<string, unknown>;
        const contentKeys = Object.keys(sectionContent);
        
        // Required fields for economy-shed type pages
        const requiredFields = [
          'title',
          'titleHighlight', 
          'description',
          'subtitle',
          'heroImage',
          'heroImageAlt',
        ];
        
        const missingFields = requiredFields.filter(field => {
          const value = sectionContent[field];
          return value === null || value === undefined || value === '';
        });
        
        if (contentKeys.length === 0 || missingFields.length > 0) {
          console.error('[useSectionContent] Incomplete section content for economy-shed-working-copy:', {
            totalFields: contentKeys.length,
            missingFields,
          });
          throw new Error('Page is not canonical: section content incomplete');
        }
      }

      // SINGLE RESOLUTION: We only reach here if sectionSuccess is true
      // This means status === 200 AND data.content exists
      const cmsRaw = data.content as Partial<T>;
      
      // CMS-safe merge: Empty CMS values ("", null, undefined) do NOT override defaults
      const merged = deepMergeWithDefaults(defaultContent, cmsRaw);
      
      // SAFETY NET: Hard reject if any invalid image path exists in merged content
      // Valid patterns: https://..., data:..., /assets/..., /uploads/...
      // Invalid patterns: src/assets/..., greenhouse-1.jpg, ../images/...
      const mergedJson = JSON.stringify(merged);
      const imageExtensions = /\.(jpg|jpeg|png|webp|gif)"/gi;
      const matches = mergedJson.match(new RegExp(`"[^"]*${imageExtensions.source}`, 'gi'));
      
      if (matches) {
        const invalidPaths = matches.filter(match => {
          const path = match.slice(1, -1); // Remove quotes
          // Valid: full URLs, data URIs, or absolute paths to /assets/ or /uploads/
          const isValid = 
            path.startsWith('http://') ||
            path.startsWith('https://') ||
            path.startsWith('//') ||
            path.startsWith('data:') ||
            path.startsWith('/assets/') ||
            path.startsWith('/uploads/');
          return !isValid;
        });
        
        if (invalidPaths.length > 0) {
          console.error("[CMS SAFETY NET] INVALID IMAGE PATHS DETECTED - REJECTING CMS DATA", {
            invalidPaths,
            section: `${pageSlug}/${sectionName}`
          });
          // DO NOT UPDATE STATE - use defaults
          hasResolvedRef.current = true;
          baselineContentRef.current = defaultContent;
          setEditedContent(defaultContent);
          setIsLoading(false);
          return;
        }
      }
      
      console.log(`[useSectionContent] Resolved ${pageSlug}/${sectionName}: ${Object.keys(merged).length} fields from CMS`);
      
      // Set baseline ref (stable reference) and edited state
      baselineContentRef.current = merged;
      setEditedContent(merged);
      
      // Mark as resolved - no further state updates for this section lifecycle
      hasResolvedRef.current = true;
      setIsLoading(false);
    };

    fetchContent();
  }, [pageSlug, sectionName, skipClientFetch]);

  // Compare against stable baseline ref; fast-path reference equality avoids JSON.stringify on every render.
  const hasChanges = useMemo(() => {
    if (baselineContentRef.current === editedContent) return false;
    return JSON.stringify(baselineContentRef.current) !== JSON.stringify(editedContent);
  }, [editedContent, baselineVersion]);

  const save = useCallback(async () => {
    const client = getBackendClient();
    if (!client) return false;

    setIsSaving(true);

    try {
      let existingQuery = (client as any)
        .from('section_content')
        .select('id, page_id');

      if (pageMetadata.pageId) {
        existingQuery = existingQuery.eq('page_id', pageMetadata.pageId).eq('section_name', sectionName);
      } else {
        existingQuery = existingQuery.eq('page_slug', pageSlug).eq('section_name', sectionName);
      }

      const { data: existing, error: existingError } = await existingQuery
        .order('updated_at', { ascending: false, nullsFirst: false })
        .limit(1)
        .maybeSingle();

      if (existingError) {
        toast.error(`Save failed: ${existingError.message || 'Query error'}`);
        console.error('[useSectionContent] Existing check error:', existingError);
        setIsSaving(false);
        return false;
      }

      const payload: Record<string, unknown> = {
        page_slug: pageSlug,
        section_name: sectionName,
        content: editedContent as unknown as Record<string, unknown>,
      };

      if (pageMetadata.pageId) {
        payload.page_id = pageMetadata.pageId;
      }

      let error;
      let writeResult;
      if (existing?.id) {
        writeResult = await (client as any)
          .from('section_content')
          .update({ content: payload.content, page_id: pageMetadata.pageId || existing.page_id })
          .eq('id', existing.id)
          .select('id');
        error = writeResult.error;
      } else {
        writeResult = await (client as any)
          .from('section_content')
          .insert(payload)
          .select('id');
        error = writeResult.error;
      }

      const writtenRow = writeResult?.data?.[0];

      if (error) {
        toast.error(`Save failed: ${error.message || 'Unknown error'}`);
        console.error('[useSectionContent] Save error:', error);
        setIsSaving(false);
        return false;
      }

      if (!writtenRow) {
        toast.error('Save failed: No row was written (check RLS policies)');
        console.error('[useSectionContent] No row returned after write');
        setIsSaving(false);
        return false;
      }

      console.log('[useSectionContent] Successfully wrote row:', writtenRow);
      toast.success('Section saved');
      // Update baseline ref (stable, no re-render) and bump version to recalc hasChanges
      baselineContentRef.current = JSON.parse(JSON.stringify(editedContent));
      setBaselineVersion(v => v + 1);
      setIsSaving(false);
      return true;
    } catch (err: any) {
      toast.error(`Save failed: ${err.message || 'Unknown error'}`);
      console.error('[useSectionContent] Exception:', err);
      setIsSaving(false);
      return false;
    }
  }, [pageSlug, sectionName, editedContent, pageMetadata]);

  const reset = useCallback(() => {
    setEditedContent(baselineContentRef.current);
  }, []);

  const updateField = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    console.log('[useSectionContent] updateField called:', {
      field: String(field),
      valueType: typeof value,
      isArray: Array.isArray(value),
      value: Array.isArray(value) ? `Array(${value.length})` : value
    });
    setEditedContent(prev => {
      const newContent = { ...prev, [field]: value };
      console.log('[useSectionContent] New content set, field:', String(field));
      return newContent;
    });
  }, []);

  const updateDynamicField = useCallback((field: string, value: string | number | boolean) => {
    setEditedContent(prev => ({ ...prev, [field]: value } as T));
  }, []);

  // Include baselineVersion in the return to ensure React re-renders when it changes
  void baselineVersion;

  return {
    content: editedContent,
    originalContent: baselineContentRef.current,
    isLoading,
    isSaving,
    hasChanges,
    updateField,
    updateDynamicField,
    save,
    reset,
    pageMetadata,
  };
}
