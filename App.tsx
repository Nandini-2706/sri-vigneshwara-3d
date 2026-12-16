import { useEffect, useState } from 'react';
import { Sidebar, NavSectionId } from './components/Sidebar';
import { DashboardSection } from './components/DashboardSection';
import { SamplesSection } from './components/SamplesSection';
import { ThankYouSection } from './components/ThankYouSection';
import { CustomIdeaModal } from './components/CustomIdeaModal';

const SECTION_IDS: NavSectionId[] = ['dashboard', 'samples', 'thank-you'];

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [presetItem, setPresetItem] = useState<string | undefined>(undefined);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: 0.01,
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavigate = (id: NavSectionId) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenIdeaModal = (item?: string) => {
    setPresetItem(item);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      {/* Left Navigation Sidebar + Top-Left Logo */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenIdeaModal={() => handleOpenIdeaModal()}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Canvas */}
      <div className="lg:pl-72">
        {/* Sticky Subtle Brand Bar on Desktop */}
        <div className="sticky top-0 z-30 hidden border-b border-stone-200/70 bg-[#faf9f6]/90 px-8 py-3 backdrop-blur-md lg:flex lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="font-semibold text-stone-900">Sri Vigneshwara 3D</span>
            <span>·</span>
            <span>Where ideas come into the real world</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-stone-500">2D Picture Preview &amp; 3D Creation</span>
            <button
              type="button"
              onClick={() => handleOpenIdeaModal()}
              className="rounded-lg bg-stone-900 px-3 py-1.5 font-semibold text-white transition hover:bg-stone-800"
            >
              Custom Order
            </button>
          </div>
        </div>

        <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <DashboardSection
            onNavigate={handleNavigate}
            onOpenIdeaModal={() => handleOpenIdeaModal()}
          />
          <SamplesSection onOpenIdeaModal={handleOpenIdeaModal} />
          <ThankYouSection
            onOpenIdeaModal={() => handleOpenIdeaModal()}
            onScrollTop={() => handleNavigate('dashboard')}
          />
        </main>
      </div>

      <CustomIdeaModal
        open={modalOpen}
        presetItem={presetItem}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
