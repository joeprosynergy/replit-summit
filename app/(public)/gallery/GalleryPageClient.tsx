"use client";

/**
 * Gallery Page - Brochure Redesign + CMS-First Architecture
 * Uses EditablePageWrapper with consolidated defaults and verified local photos.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  X,
  Plus,
  Trash2,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Maximize2,
} from 'lucide-react';
import { InlineEditable } from '@/components/admin/InlineEditable';
import InlineEditableImage from '@/components/admin/InlineEditableImage';
import InlineEditableButton from '@/components/admin/InlineEditableButton';
import { EditablePageWrapper } from '@/components/admin/EditablePageWrapper';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  galleryDefaults,
  GalleryContent,
  GalleryImage,
} from '@/data/defaults/galleryDefaults';
import { sanitizeImageSrc } from '@/lib/resolveImageSrc';

function isValidGalleryImageUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const cleaned = sanitizeImageSrc(url, '');
  if (!cleaned || cleaned === '/placeholder.svg') return false;
  return (
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://') ||
    cleaned.startsWith('/images/') ||
    cleaned.startsWith('/assets/') ||
    cleaned.startsWith('/uploads/')
  );
}

function dedupeByUrl(images: GalleryImage[]): GalleryImage[] {
  const seen = new Set<string>();
  const unique: GalleryImage[] = [];
  for (const img of images) {
    if (!img || !isValidGalleryImageUrl(img.url)) continue;
    const key = sanitizeImageSrc(img.url, '').trim();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ ...img, url: key });
  }
  return unique;
}

export default function GalleryPageClient({
  initialContent,
}: {
  initialContent?: Partial<GalleryContent> | null;
}) {
  return (
    <EditablePageWrapper<GalleryContent>
      slug="gallery"
      defaultContent={galleryDefaults}
      initialContent={initialContent}
    >
      {({ content, isEditMode, updateField }) => (
        <GalleryPageInner
          content={content}
          isEditMode={isEditMode}
          updateField={updateField}
        />
      )}
    </EditablePageWrapper>
  );
}

function GalleryPageInner({
  content,
  isEditMode,
  updateField,
}: {
  content: GalleryContent;
  isEditMode: boolean;
  updateField: <K extends keyof GalleryContent>(
    field: K,
    value: GalleryContent[K]
  ) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, true>>({});

  // Resolve images: allow both verified Cloudinary URLs and local photos,
  // deduplicated by URL, and hide any image that fails to load.
  const displayImages = useMemo<GalleryImage[]>(() => {
    const raw = Array.isArray(content.images) ? content.images : [];
    if (isEditMode) {
      return raw.length > 0 ? raw : galleryDefaults.images;
    }
    const validCmsImages = dedupeByUrl(raw).filter((img) => !failedSrcs[img.url]);
    if (validCmsImages.length > 0) {
      return validCmsImages;
    }
    return dedupeByUrl(galleryDefaults.images).filter((img) => !failedSrcs[img.url]);
  }, [content.images, isEditMode, failedSrcs]);

  // Derive categories so every tab matches actual photos present
  const categories = useMemo<string[]>(() => {
    if (isEditMode && Array.isArray(content.categories) && content.categories.length > 0) {
      return content.categories;
    }
    const present = new Set(displayImages.map((img) => img.category));
    const ordered = galleryDefaults.categories.filter(
      (cat) => cat === 'All' || present.has(cat)
    );
    displayImages.forEach((img) => {
      if (img.category && !ordered.includes(img.category)) {
        ordered.push(img.category);
      }
    });
    return ordered.length > 0 ? ordered : ['All'];
  }, [content.categories, displayImages, isEditMode]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : 'All';

  const filteredImages = useMemo(
    () =>
      activeCategory === 'All'
        ? displayImages
        : displayImages.filter((img) => img.category === activeCategory),
    [displayImages, activeCategory]
  );

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = { All: displayImages.length };
    for (const img of displayImages) {
      counts[img.category] = (counts[img.category] || 0) + 1;
    }
    return counts;
  }, [displayImages]);

  const activeLightboxImage =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filteredImages.length
      ? filteredImages[lightboxIndex]
      : null;

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, goPrev, goNext]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const updateImage = (id: string, field: keyof GalleryImage, value: string) => {
    const base = Array.isArray(content.images) ? content.images : galleryDefaults.images;
    const updated = base.map((img) =>
      img.id === id ? { ...img, [field]: value } : img
    );
    updateField('images', updated);
  };

  const addImage = () => {
    const base = Array.isArray(content.images) ? content.images : galleryDefaults.images;
    const newId = String(Date.now());
    const newImage: GalleryImage = {
      id: newId,
      url: '/images/redesign/utility-hero.jpg',
      title: 'New Summit Building',
      category: 'Utility Sheds',
    };
    updateField('images', [...base, newImage]);
  };

  const deleteImage = (id: string) => {
    const base = Array.isArray(content.images) ? content.images : galleryDefaults.images;
    updateField(
      'images',
      base.filter((img) => img.id !== id)
    );
  };

  return (
    <div className="bg-white">
      {/* Compact Breadcrumb + Title Bar */}
      <section className="bg-paper border-b border-rule py-3.5 md:py-4">
        <div className="container-custom flex flex-col gap-1">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-[0.08em] text-ink-muted"
          >
            <Link href="/" className="hover:text-rust transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-ink-muted/60" />
            <span className="text-navy">Photo Gallery</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1.5">
            <InlineEditable
              value={content.heroHeading || galleryDefaults.heroHeading}
              fieldName="heroHeading"
              onChange={(v) => updateField('heroHeading', v)}
              isEditMode={isEditMode}
              className="display-title text-2xl md:text-3xl"
              as="h1"
            />
            <InlineEditable
              value={content.heroDescription || galleryDefaults.heroDescription}
              fieldName="heroDescription"
              onChange={(v) => updateField('heroDescription', v)}
              isEditMode={isEditMode}
              className="text-ink-muted text-sm leading-snug max-w-xl"
              as="p"
            />
          </div>
        </div>
      </section>

      {/* Responsive Category Filter Pills */}
      <section className="bg-white border-b border-rule py-4">
        <div className="container-custom">
          <div
            role="tablist"
            aria-label="Filter gallery by building category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              const count = countByCategory[category] ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex items-center gap-1.5 font-heading font-extrabold text-[11px] sm:text-xs uppercase tracking-[0.08em] px-3 sm:px-3.5 py-2 rounded-[6px] border transition-colors ${
                    isActive
                      ? 'bg-navy text-white border-navy shadow-sm'
                      : 'bg-chip-bg text-navy border-rule hover:border-navy hover:bg-sky-mid'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold leading-none ${
                      isActive
                        ? 'bg-rust text-white'
                        : 'bg-white text-ink-muted border border-rule'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pt-6 pb-14 md:pt-8 md:pb-16 bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <p className="text-xs font-heading font-bold uppercase tracking-[0.08em] text-ink-muted">
              Showing{' '}
              <span className="text-navy">{filteredImages.length}</span>{' '}
              {filteredImages.length === 1 ? 'photo' : 'photos'}
              {activeCategory !== 'All' && (
                <>
                  {' '}
                  in <span className="text-rust">{activeCategory}</span>
                </>
              )}
            </p>
            {activeCategory !== 'All' && (
              <button
                type="button"
                onClick={() => handleCategoryChange('All')}
                className="text-xs font-heading font-extrabold uppercase tracking-[0.08em] text-rust hover:text-rust-dark transition-colors"
              >
                Show All Photos
              </button>
            )}
          </div>

          {isEditMode && (
            <div className="flex justify-center mb-8">
              <Button onClick={addImage} variant="outline" className="gap-2">
                <Plus className="w-4 h-4" /> Add New Image
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredImages.map((image, idx) =>
              isEditMode ? (
                <div
                  key={image.id}
                  className="group relative bg-white rounded-[12px] border-[1.25px] border-navy/30 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-top">
                    <InlineEditableImage
                      src={image.url}
                      alt={image.title}
                      onImageChange={(url) => updateImage(image.id, 'url', url)}
                      isEditMode={isEditMode}
                      imageClassName="w-full h-full object-contain object-center"
                    />
                    <button
                      type="button"
                      onClick={() => deleteImage(image.id)}
                      className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1.5 z-10"
                      title="Delete image"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 bg-paper border-t border-rule space-y-2">
                    <Input
                      value={image.title}
                      onChange={(e) => updateImage(image.id, 'title', e.target.value)}
                      placeholder="Image title"
                      className="h-8 text-sm bg-white text-ink"
                    />
                    <Select
                      value={image.category}
                      onValueChange={(v) => updateImage(image.id, 'category', v)}
                    >
                      <SelectTrigger className="h-8 text-sm bg-white text-ink">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories
                          .filter((c) => c !== 'All')
                          .map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ) : (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group bg-white rounded-[12px] border-[1.25px] border-navy/25 hover:border-navy shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-sky-top border-b border-rule">
                    <img
                      src={image.url}
                      alt={image.title}
                      loading={idx < 8 ? 'eager' : 'lazy'}
                      decoding="async"
                      onError={() => markFailed(image.url)}
                      className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-md bg-navy-dark/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="px-4 py-3 flex-1 flex flex-col justify-center">
                    <span className="font-heading font-extrabold text-[10px] uppercase tracking-[0.12em] text-rust">
                      {image.category}
                    </span>
                    <span className="font-heading font-bold text-sm text-navy group-hover:text-rust transition-colors line-clamp-1 mt-0.5">
                      {image.title}
                    </span>
                  </div>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Brochure Navy CTA Section */}
      <section className="section-navy py-16 md:py-20 border-t-[3px] border-t-rust">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <p className="font-heading font-extrabold text-xs uppercase tracking-[0.14em] text-[#F07B5B] mb-2">
            Customize Online In 3D
          </p>
          <InlineEditable
            value={content.ctaHeading || galleryDefaults.ctaHeading}
            fieldName="ctaHeading"
            onChange={(v) => updateField('ctaHeading', v)}
            isEditMode={isEditMode}
            className="font-heading font-black uppercase tracking-tight text-3xl md:text-4xl text-white mb-4"
            as="h2"
          />
          <InlineEditable
            value={content.ctaDescription || galleryDefaults.ctaDescription}
            fieldName="ctaDescription"
            type="textarea"
            onChange={(v) => updateField('ctaDescription', v)}
            isEditMode={isEditMode}
            className="text-white/80 text-base sm:text-lg mb-8 leading-relaxed"
            as="p"
          />
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-stretch sm:items-center">
            {isEditMode ? (
              <>
                <InlineEditableButton
                  text={content.ctaButton1Text || galleryDefaults.ctaButton1Text}
                  href={content.ctaButton1Link || galleryDefaults.ctaButton1Link}
                  onTextChange={(v) => updateField('ctaButton1Text', v)}
                  onHrefChange={(v) => updateField('ctaButton1Link', v)}
                  isEditMode={isEditMode}
                  isExternal={content.ctaButton1OpenInNewTab}
                  onExternalChange={(v) => updateField('ctaButton1OpenInNewTab', v)}
                >
                  <span className="btn-brochure-rust w-full sm:w-auto">
                    {content.ctaButton1Text || galleryDefaults.ctaButton1Text}
                  </span>
                </InlineEditableButton>
                <InlineEditableButton
                  text={content.ctaButton2Text || galleryDefaults.ctaButton2Text}
                  href={content.ctaButton2Link || galleryDefaults.ctaButton2Link}
                  onTextChange={(v) => updateField('ctaButton2Text', v)}
                  onHrefChange={(v) => updateField('ctaButton2Link', v)}
                  isEditMode={isEditMode}
                  isExternal={content.ctaButton2OpenInNewTab}
                  onExternalChange={(v) => updateField('ctaButton2OpenInNewTab', v)}
                >
                  <span className="btn-brochure-outline-white w-full sm:w-auto">
                    {content.ctaButton2Text || galleryDefaults.ctaButton2Text}
                  </span>
                </InlineEditableButton>
              </>
            ) : (
              <>
                <a
                  href={content.ctaButton1Link || galleryDefaults.ctaButton1Link}
                  target={content.ctaButton1OpenInNewTab ? '_blank' : undefined}
                  rel={
                    content.ctaButton1OpenInNewTab
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="btn-brochure-rust w-full sm:w-auto"
                >
                  {content.ctaButton1Text || galleryDefaults.ctaButton1Text}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href={content.ctaButton2Link || galleryDefaults.ctaButton2Link}
                  className="btn-brochure-outline-white w-full sm:w-auto"
                >
                  {content.ctaButton2Text || galleryDefaults.ctaButton2Text}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      <Dialog
        open={activeLightboxImage !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent
          hideCloseButton
          className="w-[calc(100vw-1.5rem)] max-w-4xl max-h-[90dvh] p-0 bg-navy-dark border border-white/15 rounded-[12px] overflow-hidden flex flex-col gap-0"
        >
          <DialogTitle className="sr-only">
            {activeLightboxImage ? activeLightboxImage.title : 'Building photo preview'}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {activeLightboxImage
              ? `${activeLightboxImage.title} in ${activeLightboxImage.category}`
              : 'Full-size gallery photo preview'}
          </DialogDescription>

          {activeLightboxImage && lightboxIndex !== null && (
            <>
              {/* Top Lightbox Header Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-navy border-b border-white/15 shrink-0">
                <div className="min-w-0">
                  <p className="font-heading font-extrabold text-[11px] uppercase tracking-[0.12em] text-[#F07B5B]">
                    Photo {lightboxIndex + 1} of {filteredImages.length} &middot;{' '}
                    {activeLightboxImage.category}
                  </p>
                  <p className="text-white font-heading font-bold text-sm sm:text-base truncate">
                    {activeLightboxImage.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative flex-1 min-h-0 flex items-center justify-center bg-black/50 p-3 sm:p-5">
                <img
                  src={activeLightboxImage.url}
                  alt={activeLightboxImage.title}
                  className="max-h-[58dvh] sm:max-h-[66dvh] max-w-full w-auto h-auto object-contain rounded-[6px]"
                />
              </div>

              {/* Bottom Controls Bar (always reachable inside viewport) */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-navy border-t border-white/15 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-white/10 hover:bg-white/20 text-white font-heading font-bold text-xs uppercase tracking-[0.08em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photo"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-white/10 hover:bg-white/20 text-white font-heading font-bold text-xs uppercase tracking-[0.08em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <a
                  href={content.ctaButton1Link || galleryDefaults.ctaButton1Link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[6px] bg-rust hover:bg-rust-dark text-white font-heading font-extrabold text-xs uppercase tracking-[0.08em] transition-colors"
                >
                  <span>Design in 3D</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
