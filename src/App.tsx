import { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategorySlider } from './components/CategorySlider';
import { CategoryShowcaseSection } from './components/CategoryShowcaseSection';
import { CategoryPageView } from './components/CategoryPageView';
import { EditorialDetails } from './components/EditorialDetails';
import { ManufacturingSection } from './components/ManufacturingSection';
import { CatalogueBanner } from './components/CatalogueBanner';
import { TradeEnquiry } from './components/TradeEnquiry';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { KadambLogo } from './components/Logo';
import { CATEGORY_TREE } from './data/catalogueData';
import { detectAutomatedClient, recordAndCheckBurstLimit } from './utils/botShield';

export function App() {
  const [activeCategoryPage, setActiveCategoryPage] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string>('all');
  const [blockedReason, setBlockedReason] = useState<string | null>(null);

  useEffect(() => {
    const assessment = detectAutomatedClient();
    if (assessment.suspicious) {
      setBlockedReason('Automated browser or scraper signature detected.');
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#category=')) {
        const catId = hash.replace('#category=', '').split('&')[0];
        const exists = CATEGORY_TREE.some((c) => c.id === catId);
        if (exists) {
          setActiveCategoryPage(catId);
          return;
        }
      }
      setActiveCategoryPage(null);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleOpenCategoryPage = (categoryId: string, subcategoryId?: string) => {
    setActiveCategoryPage(categoryId);
    setActiveSubcategory(subcategoryId ?? 'all');
    window.history.pushState(null, '', `#category=${categoryId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (sectionId?: string) => {
    setActiveCategoryPage(null);
    setActiveSubcategory('all');
    if (window.location.hash.startsWith('#category=')) {
      window.history.pushState(null, '', '#top');
    }
    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  };

  const handleDownloadCatalogue = () => {
    if (recordAndCheckBurstLimit()) {
      setBlockedReason('Continuous rapid requests detected from your session. Access blocked.');
      return;
    }
    const link = document.createElement('a');
    link.href = '/the-kadamb-b2b-catalogue.pdf';
    link.download = 'The-Kadamb-B2B-Catalogue-2026.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Automatically drop/block flagged bot or continuous flood sessions (zero math puzzle)
  if (blockedReason) {
    return (
      <div className="bot-gate-overlay">
        <div className="bot-gate-card">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <KadambLogo />
          </div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#9e2a2b',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            <ShieldAlert size={16} />
            Access Restricted
          </div>
          <h1 className="section-heading" style={{ fontSize: '26px' }}>
            Automated or Flood Traffic Blocked
          </h1>
          <p style={{ color: 'var(--ink-grey)', fontSize: '14px', margin: 0 }}>
            {blockedReason} Repeated continuous requests are restricted to protect The Kadamb B2B
            portal.
          </p>
        </div>
      </div>
    );
  }

  const selectedGroup = activeCategoryPage
    ? CATEGORY_TREE.find((c) => c.id === activeCategoryPage) ?? null
    : null;

  return (
    <div className="app-shell">
      <Header
        activeCategoryPage={activeCategoryPage}
        onNavigateHome={handleNavigateHome}
        onOpenCategoryPage={(catId) => handleOpenCategoryPage(catId)}
        onDownloadCatalogue={handleDownloadCatalogue}
      />

      {selectedGroup ? (
        <CategoryPageView
          group={selectedGroup}
          activeSubcategory={activeSubcategory}
          onSelectSubcategory={setActiveSubcategory}
          onBackHome={() => handleNavigateHome('top')}
          onSwitchCategory={(catId) => handleOpenCategoryPage(catId)}
          onDownloadCatalogue={handleDownloadCatalogue}
        />
      ) : (
        <main>
          <HeroSection onDownloadCatalogue={handleDownloadCatalogue} />

          <CategorySlider onOpenCategoryPage={handleOpenCategoryPage} />

          {CATEGORY_TREE.map((group, idx) => (
            <CategoryShowcaseSection
              key={group.id}
              group={group}
              tone={idx % 2 === 0 ? 'grey' : 'white'}
              onOpenCategoryPage={(catId) => handleOpenCategoryPage(catId)}
            />
          ))}

          <EditorialDetails onDownloadCatalogue={handleDownloadCatalogue} />
          <ManufacturingSection />
          <CatalogueBanner onDownloadCatalogue={handleDownloadCatalogue} />
          <TradeEnquiry />
        </main>
      )}

      <Footer
        onSelectCategory={(catId) => handleOpenCategoryPage(catId)}
        onDownloadCatalogue={handleDownloadCatalogue}
      />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
