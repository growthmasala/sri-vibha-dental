"use client";

import { useState } from "react";

interface GalleryItem {
  id: number;
  category: string;
  icon: string;
  label: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "whitening",
    icon: "auto_fix_high",
    label: "Teeth Whitening",
    caption:
      "Stubborn tea staining removed — 3 shades lighter in one session",
  },
  {
    id: 2,
    category: "braces",
    icon: "grid_view",
    label: "Braces & Aligners",
    caption:
      "Crowded lower teeth — straightened with 18 months of braces",
  },
  {
    id: 3,
    category: "smile",
    icon: "face",
    label: "Smile Designing",
    caption:
      "Chipped, discoloured front teeth — veneers + whitening",
  },
  {
    id: 4,
    category: "rootcanal",
    icon: "medical_services",
    label: "Root Canal",
    caption:
      "Infected molar saved — tooth preserved, pain resolved",
  },
  {
    id: 5,
    category: "implants",
    icon: "vital_signs",
    label: "Dental Implants",
    caption:
      "Single missing molar replaced — implant + crown",
  },
  {
    id: 6,
    category: "whitening",
    icon: "auto_fix_high",
    label: "Teeth Whitening",
    caption:
      "Years of coffee staining lifted — natural bright result",
  },
  {
    id: 7,
    category: "braces",
    icon: "grid_view",
    label: "Braces & Aligners",
    caption:
      "Moderate spacing — corrected with clear aligners, 14 months",
  },
  {
    id: 8,
    category: "smile",
    icon: "face",
    label: "Smile Designing",
    caption:
      "Full smile transformation — composite veneers, 8 teeth",
  },
];

const filterTabs = [
  { key: "all", label: "All" },
  { key: "whitening", label: "Teeth Whitening" },
  { key: "rootcanal", label: "Root Canal" },
  { key: "braces", label: "Braces & Aligners" },
  { key: "smile", label: "Smile Designing" },
  { key: "implants", label: "Dental Implants" },
];

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <div className="break-inside-avoid bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-xl transition-all border border-divider overflow-hidden">
      {/* Category header */}
      <div className="bg-primary-light px-4 py-2.5 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-lg">
          {item.icon}
        </span>
        <span className="text-primary font-semibold text-sm">
          {item.label}
        </span>
      </div>

      {/* Before / After grid */}
      <div className="grid grid-cols-2 gap-3 p-4">
        <div className="rounded-lg bg-amber-50 border border-amber-200 aspect-[4/3] flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-amber-400 text-3xl mb-1">
            image
          </span>
          <span className="text-amber-500 text-xs font-medium">Before</span>
        </div>
        <div className="rounded-lg bg-blue-50 border border-blue-200 aspect-[4/3] flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-blue-400 text-3xl mb-1">
            image
          </span>
          <span className="text-blue-500 text-xs font-medium">After</span>
        </div>
      </div>

      {/* Caption */}
      <div className="px-4 pb-4">
        <p className="text-on-surface-variant text-sm leading-relaxed">
          {item.caption}
        </p>
      </div>
    </div>
  );
}

export default function GalleryContent() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section className="bg-surface py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
            Before &amp; After
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-on-surface mb-4">
            Real Patient Transformations
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            Browse treatment results across our most popular services. Every
            case is performed right here at Sri Vibha Dental Clinic,
            Mahabubnagar.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === tab.key
                  ? "bg-primary text-white shadow-md"
                  : "bg-surface-container-lowest text-on-surface-variant border border-divider hover:border-primary hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery masonry grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-on-surface-variant text-5xl mb-3 block">
              photo_library
            </span>
            <p className="text-on-surface-variant">
              No results found for this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
