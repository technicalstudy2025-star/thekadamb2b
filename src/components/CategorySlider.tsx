import { useEffect, useRef, useState } from 'react';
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
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);
  const axisLockRef = useRef<'x' | 'y' | null>(null);
  const didSwipeRef = useRef<boolean>(false);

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

  // Auto-slide 1 card at a time across 5 / 3 / 2 slots unless user is hovering/touching
  useEffect(() => {
    if (isPaused || isDragging || maxIndex === 0) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPaused, isDragging, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const beginSwipe = (clientX: number, clientY: number) => {
    startXRef.current = clientX;
    startYRef.current = clientY;
    axisLockRef.current = null;
    didSwipeRef.current = false;
    setIsDragging(true);
    setIsPaused(true);
  };

  const moveSwipe = (clientX: number, clientY: number) => {
    if (startXRef.current === null || startYRef.current === null) return;
    const dx = clientX - startXRef.current;
    const dy = clientY - startYRef.current;

    if (axisLockRef.current === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      axisLockRef.current = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (axisLockRef.current === 'x') {
      if (Math.abs(dx) > 8) {
        didSwipeRef.current = true;
      }
      setDragOffsetPx(dx);
    }
  };

  const endSwipe = () => {
    if (startXRef.current === null) return;
    const threshold = 42;
    if (dragOffsetPx <= -threshold) {
      handleNext();
    } else if (dragOffsetPx >= threshold) {
      handlePrev();
    }
    startXRef.current = null;
    startYRef.current = null;
    axisLockRef.current = null;
    setDragOffsetPx(0);
    setIsDragging(false);
    window.setTimeout(() => {
      didSwipeRef.current = false;
      setIsPaused(false);
    }, 60);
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
              Swipe or use the arrows to browse our complete B2B furniture and lighting portfolio —
              click any division card to open its full collection.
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

        <div
          className={`slider-viewport ${isDragging ? 'is-dragging' : ''}`}
          onTouchStart={(e) => {
            if (e.touches.length === 1) {
              beginSwipe(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchMove={(e) => {
            if (e.touches.length === 1) {
              moveSwipe(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchEnd={endSwipe}
          onTouchCancel={endSwipe}
          onMouseDown={(e) => {
            if (e.button === 0) beginSwipe(e.clientX, e.clientY);
          }}
          onMouseMove={(e) => {
            if (isDragging) moveSwipe(e.clientX, e.clientY);
          }}
          onMouseUp={endSwipe}
          onMouseLeave={() => {
            if (isDragging) endSwipe();
          }}
        >
          <div
            className="slider-track"
            style={{
              ['--visible-cards' as string]: visibleCards,
              transition: isDragging ? 'none' : undefined,
              transform: `translate3d(calc(-${(currentIndex * 100) / visibleCards}% + ${dragOffsetPx}px), 0, 0)`,
            }}
          >
            {SLIDER_CATEGORIES.map((card) => (
              <div key={card.id} className="slider-item">
                <button
                  type="button"
                  onClick={() => {
                    if (didSwipeRef.current) return;
                    onOpenCategoryPage(card.targetCategoryId, card.targetSubcategoryId);
                  }}
                  className="cat-slide-card"
                >
                  <div className="cat-slide-img">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      draggable={false}
                    />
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
