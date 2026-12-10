"use client";

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useGlobalColors } from '@/hooks/useGlobalColors';

export interface BrochureColorItem {
  id?: string;
  name: string;
  color?: string;
  image?: string;
}

export interface BrochureSidingCategory {
  id: string;
  title: string;
  colors?: BrochureColorItem[];
}

interface BrochureColorsSectionProps {
  heading?: string;
  eyebrow?: string;
  description?: string;
  sidingCategories?: BrochureSidingCategory[];
  id?: string;
}

const ColorSwatch = ({
  color,
  selected,
  onSelect,
}: {
  color: BrochureColorItem;
  selected?: boolean;
  onSelect?: () => void;
}) => (
  <button
    type="button"
    onClick={onSelect}
    className={`flex flex-col items-center gap-2 p-2.5 rounded-[10px] border transition-all duration-150 ${
      selected
        ? 'border-rust bg-sky-mid shadow-sm ring-2 ring-rust/20'
        : 'border-rule bg-white hover:border-navy'
    }`}
  >
    {color.image ? (
      <div className="w-14 h-14 rounded-lg border-2 border-white shadow-sm overflow-hidden">
        <img
          src={color.image}
          alt={color.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    ) : (
      <div
        className="w-14 h-14 rounded-lg border border-black/10 shadow-sm"
        style={{ backgroundColor: color.color }}
      />
    )}
    <span className="text-xs font-medium text-navy text-center leading-tight max-w-[96px]">
      {color.name}
    </span>
  </button>
);

export function BrochureColorsSection({
  heading = 'Color & Material Options',
  eyebrow = 'Colors & Materials',
  description,
  sidingCategories,
  id,
}: BrochureColorsSectionProps) {
  const { getColorsByCategory } = useGlobalColors();
  const [selectedColor, setSelectedColor] = useState<{ name: string; color: string } | null>(null);

  const categories = (sidingCategories || []).filter((cat) => {
    const globalList = getColorsByCategory(cat.id);
    return globalList.length > 0 || (cat.colors && cat.colors.length > 0);
  });

  if (categories.length === 0) return null;

  return (
    <section id={id} className="section-padding section-sky">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-2">{eyebrow}</p>
            <h2 className="display-title text-3xl md:text-4xl">
              {heading}
            </h2>
            <div className="rust-rule mb-0" />
            {description && (
              <p className="text-ink-muted text-base mt-3 max-w-2xl">
                {description}
              </p>
            )}
          </div>
          {selectedColor && (
            <div className="inline-flex items-center gap-2.5 bg-white border border-navy rounded-full px-4 py-2 shadow-sm self-start sm:self-end">
              <span
                className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                style={{ backgroundColor: selectedColor.color }}
              />
              <span className="text-xs font-heading font-extrabold uppercase tracking-wide text-navy">
                Selected: {selectedColor.name}
              </span>
            </div>
          )}
        </div>

        <div className="bg-white rounded-[12px] border-[1.25px] border-navy shadow-sm overflow-hidden">
          <Accordion
            type="single"
            collapsible
            defaultValue={categories[0]?.id}
            className="w-full"
          >
            {categories.map((category, index) => {
              const globalList = getColorsByCategory(category.id);
              const swatches: BrochureColorItem[] =
                globalList.length > 0 ? globalList : category.colors || [];

              return (
                <AccordionItem
                  key={category.id}
                  value={category.id}
                  className={
                    index < categories.length - 1
                      ? 'border-b border-rule'
                      : 'border-none'
                  }
                >
                  <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-sky-mid/50">
                    <span className="font-heading text-base sm:text-lg font-extrabold text-navy uppercase tracking-[0.04em]">
                      {category.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3 pt-4">
                      {swatches.map((color, idx) => (
                        <ColorSwatch
                          key={color.id || `${category.id}-${color.name}-${idx}`}
                          color={color}
                          selected={selectedColor?.name === color.name}
                          onSelect={() =>
                            setSelectedColor({ name: color.name, color: color.color || '#153158' })
                          }
                        />
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export default BrochureColorsSection;
