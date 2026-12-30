import { useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { KadambLogo } from './Logo';

interface HeaderProps {
  activePage: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onOpenCategoryPage: (categoryId: string) => void;
  onOpenContactPage: () => void;
  onDownloadCatalogue: () => void;
}

export function Header({
  activePage,
  onNavigateHome,
  onOpenCategoryPage,
  onOpenContactPage,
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
          <KadambLogo size="md" />
        </button>

        <nav className="header-nav" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-link ${activePage === 'tables' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('tables')}
          >
            Tables
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === 'chairs' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('chairs')}
          >
            Chairs
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === 'beds' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('beds')}
          >
            Beds
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === 'almirahs' ? 'active' : ''}`}
            onClick={() => onOpenCategoryPage('almirahs')}
          >
            Almirahs
          </button>
          <button
            type="button"
            className={`nav-link ${activePage === 'lamps' ? 'active' : ''}`}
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
          <button
            type="button"
            className={`nav-link ${activePage === 'contact' ? 'active' : ''}`}
            onClick={onOpenContactPage}
          >
            Contact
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
            onClick={onOpenContactPage}
            className="btn btn-primary btn-sm"
          >
            Contact Us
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
          onClick={() => handleNavClick(onOpenContactPage)}
        >
          Contact Us
        </button>
        <button
          type="button"
          onClick={() => handleNavClick(onDownloadCatalogue)}
          className="btn btn-gold"
        >
          <Download size={15} />
          Download Catalogue PDF
        </button>
      </div>
    </header>
  );
}
