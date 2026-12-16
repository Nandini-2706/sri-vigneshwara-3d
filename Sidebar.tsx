import { LayoutDashboard, Images, HeartHandshake, Sparkles, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export type NavSectionId = 'dashboard' | 'samples' | 'thank-you';

interface SidebarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
  onOpenIdeaModal: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; subtitle: string; icon: typeof LayoutDashboard }[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    subtitle: 'Title & 3D Mission',
    icon: LayoutDashboard,
  },
  {
    id: 'samples',
    label: 'Sample Images',
    subtitle: 'Items & Descriptions',
    icon: Images,
  },
  {
    id: 'thank-you',
    label: 'Thank You',
    subtitle: 'Closing & Contact',
    icon: HeartHandshake,
  },
];

export function Sidebar({
  activeSection,
  onNavigate,
  onOpenIdeaModal,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  const handleSelect = (id: NavSectionId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header with Logo in Top Left */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-stone-200/80 bg-[#faf9f6]/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <a
          href="#dashboard"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('dashboard');
          }}
          className="focus:outline-none"
        >
          <Logo />
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 shadow-xs transition hover:bg-stone-100"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-stone-900/25 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar (Fixed on Desktop, Slide-over on Mobile) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col justify-between border-r border-stone-200/80 bg-white/95 backdrop-blur-md transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0 shadow-xl' : '-translate-x-full'
        }`}
        aria-label="Primary Sidebar Navigation"
      >
        <div>
          {/* Top-Left Logo */}
          <div className="border-b border-stone-100 px-6 py-6">
            <a
              href="#dashboard"
              onClick={(e) => {
                e.preventDefault();
                handleSelect('dashboard');
              }}
              className="block focus:outline-none"
            >
              <Logo />
            </a>
          </div>

          {/* Left Navigation Links */}
          <nav className="px-4 py-6">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-stone-400">
              Studio Navigation
            </p>
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                const isLast = idx === NAV_ITEMS.length - 1;
                return (
                  <li key={item.id} className={isLast ? 'pt-3 mt-3 border-t border-stone-100' : ''}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'text-stone-600 hover:bg-stone-100/80 hover:text-stone-900'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isActive
                            ? 'bg-stone-800 text-amber-300'
                            : 'bg-stone-100 text-stone-500 group-hover:bg-white group-hover:text-stone-800'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold leading-tight">{item.label}</div>
                        <div
                          className={`text-[11px] leading-tight mt-0.5 ${
                            isActive ? 'text-stone-300' : 'text-stone-400'
                          }`}
                        >
                          {item.subtitle}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Bottom Studio Card */}
        <div className="p-4">
          <div className="rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-50/80 to-stone-50 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
              <Sparkles className="h-3.5 w-3.5" />
              <span>2D Picture + 3D Print</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              Whatever is in your mind, we preview it first and craft it into reality.
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenIdeaModal();
              }}
              className="mt-3 w-full rounded-xl bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-stone-800 active:scale-[0.99]"
            >
              Share Your Idea
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
