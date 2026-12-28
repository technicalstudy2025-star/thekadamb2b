import { ArrowRight } from 'lucide-react';
import { CATALOGUE_PRODUCTS, type CategoryGroup } from '../data/catalogueData';

interface CategoryShowcaseSectionProps {
  group: CategoryGroup;
  tone: 'white' | 'grey';
  onOpenCategoryPage: (categoryId: string) => void;
}

export function CategoryShowcaseSection({
  group,
  tone,
  onOpenCategoryPage,
}: CategoryShowcaseSectionProps) {
  const items = CATALOGUE_PRODUCTS.filter((p) => p.categoryId === group.id);
  const previewItems = items.slice(0, 4);
  const gridClass = previewItems.length === 3 ? 'showcase-grid-3' : 'showcase-grid';

  return (
    <section
      id={group.id}
      className={`section ${tone === 'grey' ? 'section-grey' : 'section-white'}`}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="eyebrow">{group.eyebrow}</p>
            <h2 className="section-heading">{group.label}</h2>
            <p className="section-subtitle">{group.tagline}</p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCategoryPage(group.id)}
            className="btn btn-view-all"
          >
            View All {group.shortTitle} ({items.length})
            <ArrowRight size={14} color="#b68d40" />
          </button>
        </div>

        <div className={gridClass}>
          {previewItems.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-img-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />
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
      </div>
    </section>
  );
}
