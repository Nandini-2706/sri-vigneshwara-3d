import { useState } from 'react';
import { Eye, Sparkles, X, CheckCircle2, Search } from 'lucide-react';
import { SAMPLE_ITEMS, MORE_CUSTOM_CREATIONS, SampleCategory, SampleItem } from '../data/catalog';

interface SamplesSectionProps {
  onOpenIdeaModal: (presetItem?: string) => void;
}

const CATEGORIES: SampleCategory[] = [
  'All',
  'Devotional & Wall Art',
  'Human Dolls & Keychains',
  'Decor & Organizers',
  'Toys & Gifts',
];

export function SamplesSection({ onOpenIdeaModal }: SamplesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<SampleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<SampleItem | null>(null);

  const filteredItems = SAMPLE_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="samples" className="scroll-mt-16 border-t border-stone-200/70 py-16 lg:py-24">
      {/* Consistent Business Header */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-amber-800">
              Sri Vigneshwara 3D · Sample Images &amp; Descriptions
            </div>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
              Real 3D Creations &amp; Showcase
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Browse real 3D-crafted wall mounts, backlit Krishna art, custom human dolls, couple
              keychains, organizers, and cute toys. Anything you wish can be previewed in 2D and
              made in 3D.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Krishna, Doll, Toy..."
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pr-3 pl-9 text-xs text-stone-800 placeholder:text-stone-400 shadow-2xs focus:border-stone-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 self-start rounded-2xl border border-stone-200 bg-white p-1.5 shadow-2xs">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-stone-900 text-white shadow-2xs'
                    : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Real Photo Samples Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* Photo Container */}
            <div className="relative aspect-square overflow-hidden bg-stone-100">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                  item.imagePosition === 'top' ? 'object-top' : 'object-center'
                }`}
              />

              <div className="absolute top-3 left-3">
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-stone-800 backdrop-blur-xs shadow-2xs">
                  {item.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-stone-900/85 px-3 py-1.5 text-xs font-semibold text-white opacity-95 backdrop-blur-xs transition hover:bg-stone-900"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Inspect</span>
              </button>
            </div>

            {/* Content (Description Only — No Prices) */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-stone-900">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-amber-800">{item.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.description}</p>
              </div>

              <div className="mt-5 border-t border-stone-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="rounded-md bg-[#faf9f6] px-2 py-0.5 text-[11px] font-medium text-stone-600 ring-1 ring-stone-200/60"
                    >
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="mt-8 rounded-3xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
          No matching items found for “{searchQuery}”. Clear the search or request a custom 3D
          creation below.
        </div>
      )}

      {/* More Custom Creations Directory */}
      <div className="mt-10 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-800">
              Even More We Make
            </span>
            <h3 className="font-display mt-1 text-xl font-bold text-stone-900">
              Additional Custom 3D Creations Available on Order
            </h3>
          </div>
          <span className="text-xs font-medium text-stone-500">
            2D Preview Picture Included
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_CUSTOM_CREATIONS.map((extra) => (
            <button
              key={extra.title}
              type="button"
              onClick={() => onOpenIdeaModal(extra.title)}
              className="group rounded-2xl border border-stone-100 bg-[#faf9f6] p-4 text-left transition hover:border-amber-300 hover:bg-amber-50/40"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                {extra.category}
              </div>
              <h4 className="font-display mt-1 text-sm font-bold text-stone-900 group-hover:text-amber-900">
                {extra.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{extra.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Wish Banner */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-stone-300 bg-white/70 p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-800">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-stone-900 sm:text-lg">
              Have something unique in mind that isn’t shown here?
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Anything can be made with our 3D machine. Share what is in your brain, and we will
              prepare a 2D picture and 3D model for your custom wish.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenIdeaModal()}
          className="shrink-0 rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800"
        >
          Request Custom Design
        </button>
      </div>

      {/* Sample Lightbox Modal (Full Uncropped Photo) */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm backdrop-blur-xs transition hover:bg-white hover:text-stone-900"
              aria-label="Close sample details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex max-h-[55vh] w-full items-center justify-center bg-stone-100">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="max-h-[55vh] w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                {activeItem.category}
              </span>

              <h3 className="font-display mt-3 text-2xl font-bold text-stone-900">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {activeItem.description}
              </p>

              <div className="mt-5 rounded-2xl border border-stone-100 bg-[#faf9f6] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Included Preview
                </div>
                <div className="mt-1 text-sm font-semibold text-stone-800">
                  {activeItem.previewType}
                </div>
                <ul className="mt-3 space-y-1.5">
                  {activeItem.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2 text-xs text-stone-600">
                      <CheckCircle2 className="h-3.5 w-3.5 text-amber-700" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="rounded-xl border border-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeItem.title;
                    setActiveItem(null);
                    onOpenIdeaModal(title);
                  }}
                  className="rounded-xl bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
                >
                  Customize This Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
