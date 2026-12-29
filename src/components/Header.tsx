import { useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { KadambLogo } from './Logo';

interface HeaderProps {
  activeCategoryPage: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onOpenCategoryPage: (categoryId: string) => void;
  onDownloadCatalogue: () => void;
}

export function Header({
  activeCategoryPage,
  onNavigateHome,
  onOpenCategoryPage,
  onDownloadCatalogue,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          onClick={() => onNavigateHome('top')}
          aria-label="The Kadamb Home"
          style={{ background: 'transparent', border: 'none', padding: 0, textAlign: 'left' }}
        >
          <KadambLogo />
        </button>

        <nav className="header-nav" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-link ${activeCategoryPage === 'tables' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('tables')}
          >
            Tables
          </button>
          <button
            type="button"
            className={`nav-link ${activeCategoryPage === 'chairs' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('chairs')}
          >
            Chairs
          </button>
          <button
            type="button"
            className={`nav-link ${activeCategoryPage === 'beds' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('beds')}
          >
            Beds
          </button>
          <button
            type="button"
            className={`nav-link ${activeCategoryPage === 'almirahs' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('almirahs')}
          >
            Almirahs
          </button>
          <button
            type="button"
            className={`nav-link ${activeCategoryPage === 'lamps' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('lamps')}
          >
            Lamps &amp; Lighting
          </button>
          <button
            type="button"
            className="nav-link"
            onClick={() => onNavigateHome('manufacturing-facility')}
          >
            Manufacturing Facility
          </button>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={onDownloadCatalogue}
            className="btn btn-gold-outline btn-sm"
          >
            <span className="btn-icon-badge">
              <Download size={12} />
            </span>
            Catalogue PDF
          </button>
          <button
            type="button"
            onClick={() => onNavigateHome('trade-enquiry')}
            className="btn btn-primary btn-sm"
          >
            Trade Desk
            <ArrowUpRight size={14} color="#d7be84" />
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onOpenCategoryPage('tables'))}
        >
          Tables
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onOpenCategoryPage('chairs'))}
        >
          Chairs &amp; Seating
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onOpenCategoryPage('beds'))}
        >
          Beds &amp; Suites
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onOpenCategoryPage('almirahs'))}
        >
          Almirahs &amp; Cabinets
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onOpenCategoryPage('lamps'))}
        >
          Lamps &amp; Lighting
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onNavigateHome('manufacturing-facility'))}
        >
          Manufacturing Facility
        </button>
        <button
          type="button"
          className="nav-link"
          style={{ textAlign: 'left' }}
          onClick={() => handleNavClick(() => onNavigateHome('trade-enquiry'))}
        >
          B2B Trade Desk
        </button>
        <button
          type="button"
          onClick={() => handleNavClick(onDownloadCatalogue)}
          className="btn btn-gold"
        >
          <Download size={15} />
          Download B2B Catalogue PDF
        </button>
      </div>
    </header>
  );
}
