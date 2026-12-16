import { ArrowRight, Brain, Compass, Image as ImageIcon, Box, Sparkles } from 'lucide-react';
import { CAPABILITIES_TAGS } from '../data/catalog';
import { NavSectionId } from './Sidebar';

interface DashboardSectionProps {
  onNavigate: (id: NavSectionId) => void;
  onOpenIdeaModal: () => void;
}

const EVOLUTION_STEPS = [
  {
    step: '01',
    title: 'In Your Brain',
    description: 'Share any wish, memory, photo, or rough thought — no design skills needed.',
    icon: Brain,
  },
  {
    step: '02',
    title: '2D Picture Preview',
    description: 'We give you a clear 2D concept picture first so you see your idea before printing.',
    icon: ImageIcon,
  },
  {
    step: '03',
    title: '3D Digital Evolution',
    description: 'Sculpted and engineered with precision layers, proportions, and surface detail.',
    icon: Compass,
  },
  {
    step: '04',
    title: 'Into the Real World',
    description: 'Printed on our 3D machine and finished ready to hold, gift, or display.',
    icon: Box,
  },
];

export function DashboardSection({ onNavigate, onOpenIdeaModal }: DashboardSectionProps) {
  return (
    <section id="dashboard" className="scroll-mt-16 pt-8 pb-16 lg:pt-12 lg:pb-24">
      {/* Starting Page Title & Evolution Header */}
      <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs sm:p-10 lg:p-12">
        <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-50" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/90 px-3.5 py-1 text-xs font-semibold text-amber-800">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Custom 3D Fabrication Studio</span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-stone-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Sri Vigneshwara 3D
            </h1>

            <p className="font-display mt-3 text-lg font-semibold text-amber-800 sm:text-2xl">
              Where ideas come into the real world.
            </p>

            <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
              Whatever you wish to make, you can make it here. Whatever is in your brain, we bring
              it into <span className="font-semibold text-stone-900">3D or 2D</span> — starting with
              a clear picture of your idea before our 3D machine evolves it into a physical
              creation.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenIdeaModal}
                className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-stone-800 active:scale-[0.99]"
              >
                <span>Create Whatever You Wish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('samples')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-50"
              >
                <span>Explore Sample Images</span>
              </button>
            </div>
          </div>

          {/* Real 3D Machine Fabrication Showcase Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 shadow-sm">
              <img
                src="./images/3d-printer-car.jpg"
                alt="3D printer crafting a custom miniature car layer by layer"
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/4]"
              />
              <div className="border-t border-stone-200/70 bg-white/95 px-4 py-2.5 text-xs font-medium text-stone-600">
                Precision 3D machine turning digital concepts into tangible objects.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our 3D Mission + Idea Evolution Grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* 3D Mission Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-stone-900 p-7 text-stone-100 shadow-xs lg:col-span-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
              Our 3D Mission
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
              Turning Imagination Into Tangible Form
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-300">
              Our mission at <strong className="text-white">Sri Vigneshwara 3D</strong> is to make
              custom 3D creation personal, visual, and limitless. From sacred Krishna wall mounts,
              Radha Krishna sets, Adiyogi, Hanuman &amp; Balaji idols to human 3D busts, cinema
              collectibles, toys, bookmarks, lithophane frames, and home utility pieces — anything
              can be made.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Every project begins with clarity: we translate your thought into a{' '}
              <span className="text-amber-300 font-medium">2D picture or 3D preview</span> first,
              refining it until it matches your exact vision.
            </p>
          </div>

          <div className="mt-6 border-t border-stone-800 pt-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="font-display text-xl font-bold text-amber-300">2D + 3D</div>
                <div className="text-xs text-stone-400">Visual picture before build</div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white">100% Custom</div>
                <div className="text-xs text-stone-400">Made to your exact wish</div>
              </div>
            </div>
          </div>
        </div>

        {/* Evolution Workflow Steps */}
        <div className="rounded-3xl border border-stone-200/90 bg-white p-7 shadow-xs lg:col-span-7">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-stone-400">
              The Evolution Process
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-stone-900">
              How Your Idea Evolves Into Reality
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {EVOLUTION_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-stone-100 bg-[#faf9f6] p-4 transition hover:border-stone-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-stone-800 shadow-2xs ring-1 ring-stone-200/70">
                      <Icon className="h-4 w-4 text-amber-700" />
                    </span>
                    <span className="font-display text-xs font-bold text-stone-300">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-sm font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* What We Make Pills */}
      <div className="mt-6 rounded-3xl border border-stone-200/90 bg-white px-6 py-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 shrink-0">
            What We Craft
          </span>
          <div className="flex flex-wrap gap-2">
            {CAPABILITIES_TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-200/80 bg-[#faf9f6] px-3 py-1 text-xs font-medium text-stone-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
