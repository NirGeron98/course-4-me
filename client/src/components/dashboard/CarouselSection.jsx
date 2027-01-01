import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// CarouselSection — heading, arrows and a link to the full list around one
// page of cards on the home screen.
// Props: id, title, total, visibleCount, index (first visible card),
// onPrev / onNext, allHref, empty (rendered instead of cards when total is 0).
const ARROW_CLASS =
  'flex h-10 w-10 items-center justify-center rounded-button text-slate-700 transition-colors duration-ui hover:bg-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand';

const CarouselSection = ({ id, title, total, visibleCount, index, onPrev, onNext, allHref, empty, children }) => (
  <section aria-labelledby={id}>
    <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
      <h2 id={id} className="text-xl font-bold text-slate-900 sm:text-[1.6875rem]">
        {title}
        {total > 0 && <span className="mr-2 text-base font-normal text-muted">{total}</span>}
      </h2>
      <div className="flex items-center gap-1">
        {total > visibleCount && (
          <>
            <button type="button" onClick={onPrev} aria-label="הקודם" className={ARROW_CLASS}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="sr-only" dir="ltr">{`${index + 1}-${Math.min(index + visibleCount, total)} / ${total}`}</span>
            <button type="button" onClick={onNext} aria-label="הבא" className={ARROW_CLASS}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
        {total > 0 && (
          <Link
            to={allHref}
            className="mr-2 rounded-button px-1 py-2 font-semibold text-brand hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            הכול
          </Link>
        )}
      </div>
    </div>

    {total === 0 ? (
      empty
    ) : (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">{children}</div>
    )}
  </section>
);

export default CarouselSection;
