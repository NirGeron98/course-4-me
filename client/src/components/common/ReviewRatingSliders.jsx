import React from "react";

// ReviewRatingSliders — compact 1–5 rating control shared by course and lecturer
// review forms. The exported name is retained so existing form integrations stay
// unchanged, while the interaction is clearer than five full-width sliders.
const TONES = {
  course: { selected: "bg-brand", icon: "text-brand", ring: "focus-visible:ring-brand" },
  lecturer: {
    selected: "bg-accent-lecturer",
    icon: "text-accent-lecturer",
    ring: "focus-visible:ring-accent-lecturer",
  },
};

const ReviewRatingSliders = ({
  criteria = [],
  values = {},
  onChange,
  min = 1,
  max = 5,
  disabled = false,
  tone = "course",
}) => {
  if (!criteria.length) return null;

  const { selected, icon, ring } = TONES[tone] || TONES.course;
  const scores = Array.from({ length: max - min + 1 }, (_, index) => min + index);

  return (
    <fieldset disabled={disabled} className="min-w-0" dir="rtl">
      <legend className="mb-2 text-sm font-semibold text-slate-800">
        דרגו את החוויה שלכם
      </legend>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
        {criteria.map(({ key, label, icon: Icon }) => {
          const value = Number(values?.[key] ?? min);
          const clamped = Math.min(Math.max(value, min), max);

          return (
            <div
              key={key}
              className="rounded-card border border-slate-200 bg-surface-raised p-3"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  {Icon && (
                    <Icon className={`h-4 w-4 shrink-0 ${icon}`} aria-hidden="true" />
                  )}
                  <span className="truncate text-sm font-medium text-slate-800">{label}</span>
                </div>
                <span className="shrink-0 text-xs font-bold tabular-nums text-slate-600" aria-live="polite">
                  {clamped}<span className="font-medium text-muted">/{max}</span>
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1" dir="rtl" role="group" aria-label={label}>
                {scores.map((score) => {
                  const isSelected = score === clamped;
                  return (
                    <button
                      key={score}
                      type="button"
                      onClick={() => onChange?.(key, score)}
                      aria-label={`${label}: ${score} מתוך ${max}`}
                      aria-pressed={isSelected}
                      disabled={disabled}
                      className={`h-10 rounded-button text-sm font-bold transition-all duration-ui ease-ui focus:outline-none focus-visible:ring-2 ${ring} disabled:cursor-not-allowed disabled:opacity-60 ${
                        isSelected
                          ? `${selected} text-white`
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {score}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
};

export default ReviewRatingSliders;
