import { ArrowLeft, Download } from 'lucide-react';
import {
  CATALOGUE_PRODUCTS,
  CATEGORY_TREE,
  type CategoryGroup,
} from '../data/catalogueData';

interface CategoryPageViewProps {
  group: CategoryGroup;
  activeSubcategory: string;
  onSelectSubcategory: (subId: string) => void;
  onBackHome: () => void;
  onSwitchCategory: (categoryId: string) => void;
  onDownloadCatalogue: () => void;
}

export function CategoryPageView({
  group,
  activeSubcategory,
  onSelectSubcategory,
  onBackHome,
  onSwitchCategory,
  onDownloadCatalogue,
}: CategoryPageViewProps) {
  const allCategoryItems = CATALOGUE_PRODUCTS.filter((p) => p.categoryId === group.id);
  const filteredItems =
    activeSubcategory === 'all'
      ? allCategoryItems
      : allCategoryItems.filter((p) => p.subcategoryId === activeSubcategory);

  return (
    <main>
      <section className="category-page-hero">
        <div className="container">
          <div className="breadcrumb-bar">
            <button
              type="button"
              onClick={onBackHome}
              className="btn btn-view-all"
            >
              <ArrowLeft size={14} color="#b68d40" />
              Back to Homepage
            </button>

            <div className="breadcrumb-trail" aria-label="Breadcrumb">
              <span>Home</span>
              <span>/</span>
              <strong>{group.label}</strong>
            </div>
          </div>

          <div className="category-hero-split">
            <div>
              <p className="eyebrow">{group.eyebrow}</p>
              <h1 className="hero-title" style={{ fontSize: 'clamp(34px, 4vw, 50px)' }}>
                {group.label}
              </h1>
              <p className="hero-desc">{group.description}</p>

              <div className="hero-actions">
                <button
                  type="button"
                  onClick={onDownloadCatalogue}
                  className="btn btn-gold"
                >
                  <Download size={15} />
                  Download {group.shortTitle} Catalogue PDF
                </button>
              </div>
            </div>

            <div className="category-hero-media">
              <img src={group.image} alt={`${group.label} B2B showcase`} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-header-row" style={{ marginBottom: '22px' }}>
            <div>
              <p className="eyebrow">Sub-Category Filter</p>
              <h2 className="section-heading" style={{ fontSize: '30px' }}>
                {group.label} Portfolio ({filteredItems.length})
              </h2>
            </div>
          </div>

          <div className="subcat-pills" role="tablist" aria-label="Subcategory Filter">
            <button
              type="button"
              className={`subcat-pill ${activeSubcategory === 'all' ? 'active' : ''}`}
              onClick={() => onSelectSubcategory('all')}
            >
              All {group.shortTitle}
            </button>
            {group.subcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                className={`subcat-pill ${activeSubcategory === sub.id ? 'active' : ''}`}
                onClick={() => onSelectSubcategory(sub.id)}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="showcase-grid-3">
            {filteredItems.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-img-wrap">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">{product.collection}</span>
                </div>
                <div className="product-body">
                  <span className="product-category-label">
                    {product.subcategoryLabel}
                  </span>
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-material">{product.material}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="category-switcher-strip">
            <div>
              <p className="eyebrow" style={{ marginBottom: '4px' }}>
                Explore Other Divisions
              </p>
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '21px' }}>
                Switch Category View
              </strong>
            </div>

            <div className="category-switcher-links">
              {CATEGORY_TREE.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSwitchCategory(cat.id)}
                  className={`btn btn-sm ${
                    cat.id === group.id ? 'btn-primary' : 'btn-gold-outline'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
