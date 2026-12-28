import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDER_CATEGORIES } from '../data/catalogueData';

interface CategorySliderProps {
  onOpenCategoryPage: (categoryId: string, subcategoryId?: string) => void;
}

function getVisibleCardsCount(width: number): number {
  if (width >= 1024) return 5;
  if (width >= 640) return 3;
  return 2;
}

export function CategorySlider({ onOpenCategoryPage }: CategorySliderProps) {
  const [visibleCards, setVisibleCards] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCardsCount(window.innerWidth) : 5,
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const totalCards = SLIDER_CATEGORIES.length;
  const maxIndex = Math.max(0, totalCards - visibleCards);

  useEffect(() => {
    const onResize = () => {
      const nextCount = getVisibleCardsCount(window.innerWidth);
      setVisibleCards(nextCount);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalCards - nextCount)));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [totalCards]);

  // Auto-slide 1 card at a time smoothly across 5 / 3 / 2 slots
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="category-slider"
      className="section section-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="eyebrow">Explore By Division</p>
            <h2 className="section-heading">Curated Product Categories</h2>
            <p className="section-subtitle">
              Navigate our complete B2B furniture and lighting portfolio — click any division card
              to open its full collection.
            </p>
          </div>

          <div className="slider-controls">
            <span className="slider-counter">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(maxIndex + 1).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="slider-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous category"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="slider-arrow-btn"
              onClick={handleNext}
              aria-label="Next category"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="slider-viewport">
          <div
            className="slider-track"
            style={{
              ['--visible-cards' as string]: visibleCards,
              transform: `translate3d(-${(currentIndex * 100) / visibleCards}%, 0, 0)`,
            }}
          >
            {SLIDER_CATEGORIES.map((card) => (
              <div key={card.id} className="slider-item">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCategoryPage(card.targetCategoryId, card.targetSubcategoryId)
                  }
                  className="cat-slide-card"
                >
                  <div className="cat-slide-img">
                    <img src={card.image} alt={card.title} loading="lazy" />
                  </div>
                  <div className="cat-slide-body">
                    <span className="cat-slide-kicker">{card.kicker}</span>
                    <h3 className="cat-slide-title">
                      <span>{card.title}</span>
                      <ArrowRight size={15} color="#b68d40" />
                    </h3>
                    <p className="cat-slide-sub">{card.subtitle}</p>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
