import React from "react";

// Banner — the large rounded block that opens every page. Course and general
// pages use the deep green tone, lecturer pages the purple one.
// Pair its buttons with Button's `banner` and `bannerGhost` variants.
const TONES = {
  course: "bg-hero text-white",
  lecturer: "bg-hero-lecturer text-hero-lecturer-ink",
};

const Banner = ({ tone = "course", width = "max-w-7xl", className = "", children }) => (
  <div className={`${width} mx-auto px-4 pt-2 sm:px-6 lg:px-8`} dir="rtl">
    <div
      className={`rounded-card-lg px-5 py-6 sm:rounded-hero sm:px-10 sm:py-9 ${TONES[tone] || TONES.course} ${className}`.trim()}
    >
      {children}
    </div>
  </div>
);

const STAR_PATH = "m12 2.5 2.9 6.2 6.7.8-5 4.6 1.3 6.7-5.9-3.3-5.9 3.3 1.3-6.7-5-4.6 6.7-.8z";

// Takes the place of BannerScore before the first review.
export const BannerNoScore = ({ caption }) => (
  <div className="shrink-0">
    <div className="flex gap-1.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="h-9 w-9 opacity-60 sm:h-11 sm:w-11"
        >
          <path d={STAR_PATH} />
        </svg>
      ))}
    </div>
    <p className="mt-3 text-2xl font-bold">טרם דורג</p>
    <p className="text-sm sm:text-base">{caption}</p>
  </div>
);

// The oversized rating shown at the end of a course or lecturer banner.
export const BannerScore = ({ rating, caption, tone = "course" }) => (
  <div className="shrink-0">
    <div className="flex items-center gap-3">
      <span className="text-6xl font-extrabold leading-none tabular-nums sm:text-7xl lg:text-8xl">
        {Number(rating).toFixed(1)}
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`h-8 w-8 sm:h-10 sm:w-10 ${tone === "lecturer" ? "text-accent-lecturer" : "text-lime"}`}
      >
        <path d={STAR_PATH} />
      </svg>
    </div>
    <p className="mt-3 text-sm font-medium sm:text-base">{caption}</p>
  </div>
);

export default Banner;
