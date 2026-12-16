import { HeartHandshake, Sparkles, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { Logo } from './Logo';

interface ThankYouSectionProps {
  onOpenIdeaModal: () => void;
  onScrollTop: () => void;
}

export function ThankYouSection({ onOpenIdeaModal, onScrollTop }: ThankYouSectionProps) {
  return (
    <footer id="thank-you" className="scroll-mt-16 border-t border-stone-200/70 pt-16 pb-12 lg:pt-24">
      {/* Thank You Piece */}
      <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-8 shadow-xs sm:p-12">
        <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-40" />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-800 ring-1 ring-amber-200/80">
            <HeartHandshake className="h-6 w-6" />
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-amber-800">
            Thank You
          </p>

          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            Thank You for Exploring Sri Vigneshwara 3D
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            We believe every idea deserves to exist beyond imagination. Whatever you wish to make —
            from Lord Krishna wall mounts, swinging Radha Krishna cradles, Temple &amp; Vinayaka
            dolls, human 3D idols, and Adiyogi or Taj Mahal models to OG collectibles, superheroes,
            kids characters, lithophane frames, and home utility pieces — tell us what is in your
            brain, preview it in 2D or 3D, and let us craft it into the real world.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenIdeaModal}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-stone-800"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>Start Your Custom 3D Idea</span>
            </button>
            <button
              type="button"
              onClick={onScrollTop}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </div>

        {/* Contact Details Row */}
        <div className="relative z-10 mt-10 grid gap-4 border-t border-stone-100 pt-8 sm:grid-cols-3">
          <a
            href="tel:+91 83328 99544"
            className="flex items-center gap-3 rounded-2xl bg-[#faf9f6] px-4 py-3.5 transition hover:bg-stone-100"
          >
            <Phone className="h-4 w-4 text-amber-800 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Phone / WhatsApp
              </div>
              <div className="text-xs font-semibold text-stone-900 truncate">
                +91 8074 903 170
              </div>
            </div>
          </a>

          <a
            href="mailto:SriVigneshwara3d@gmail.com"
            className="flex items-center gap-3 rounded-2xl bg-[#faf9f6] px-4 py-3.5 transition hover:bg-stone-100"
          >
            <Mail className="h-4 w-4 text-amber-800 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Email
              </div>
              <div className="text-xs font-semibold text-stone-900 truncate">
                SriVigneshwara3d@gmail.com
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3 rounded-2xl bg-[#faf9f6] px-4 py-3.5">
            <MapPin className="h-4 w-4 text-amber-800 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                3D Studio
              </div>
              <div className="text-xs font-semibold text-stone-800 truncate">
                Custom Orders · Pan-India Delivery
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 px-2 text-xs text-stone-400 sm:flex-row">
        <Logo />
        <p>
          © {new Date().getFullYear()} Sri Vigneshwara 3D. Where ideas come into the real world.
        </p>
      </div>
    </footer>
  );
}
