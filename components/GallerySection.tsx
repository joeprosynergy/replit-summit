"use client";

import { useState } from 'react';
import { Grid } from 'lucide-react';
import { filterValidGalleryImages } from '@/lib/resolveImageSrc';

interface GallerySectionProps {
  images: { src: string; alt: string }[];
  title?: string;
}

const GallerySection = ({ images, title }: GallerySectionProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, true>>({});

  const validImages = filterValidGalleryImages(images).filter((img) => !failedSrcs[img.src]);
  if (validImages.length === 0) return null;

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  const safeIndex = activeIndex < validImages.length ? activeIndex : 0;
  const activeImage = validImages[safeIndex] || validImages[0];
  const previewThumbs = validImages.slice(0, 6);

  return (
    <div className="space-y-6">
      {title && (
        <h2 className="display-title text-2xl md:text-3xl text-center mb-6">
          {title}
        </h2>
      )}

      {/* Brochure Interactive Gallery Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-5 items-stretch">
        <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden border-[1.5px] border-navy bg-sky-top shadow-md">
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onError={() => markFailed(activeImage.src)}
            className="w-full h-full object-contain object-center"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/55 to-transparent px-5 py-4">
            <p className="font-heading font-extrabold text-[11px] uppercase tracking-[0.12em] text-[#F07B5B]">
              Photo {safeIndex + 1} of {validImages.length}
            </p>
            <p className="text-white font-semibold text-sm sm:text-base line-clamp-1">
              {activeImage.alt}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-2 gap-3 content-start">
          {previewThumbs.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative aspect-[4/3] rounded-[8px] overflow-hidden bg-sky-top border-2 transition-all duration-150 ${
                  isActive
                    ? 'border-rust ring-2 ring-rust/25 shadow-sm'
                    : 'border-navy/25 hover:border-navy'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  decoding="async"
                  onError={() => markFailed(image.src)}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-200"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Expand All Photos Toggle when > 6 */}
      {validImages.length > 6 && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="btn-brochure-outline py-2.5 px-6 text-xs"
          >
            <Grid className="h-4 w-4" />
            {showAll ? 'Hide Full Grid' : `View All ${validImages.length} Photos`}
          </button>
        </div>
      )}

      {showAll && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
          {validImages.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                setShowAll(false);
              }}
              className="aspect-[4/3] overflow-hidden rounded-[8px] bg-sky-top border border-navy/30 hover:border-rust transition-colors"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-contain object-center hover:scale-105 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default GallerySection;
