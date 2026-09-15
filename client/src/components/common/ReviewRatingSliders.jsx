import React from "react";

// ReviewRatingSliders — compact 1–5 rating control shared by course and lecturer
// review forms. The exported name is retained so existing form integrations stay
// unchanged, while the interaction is clearer than five full-width sliders.
const ReviewRatingSliders = ({
  criteria = [],
  values = {},
  onChange,
  min = 1,
  max = 5,
  disabled = false,
  accentClass = "bg-brand",
}) => {
  if (!criteria.length) return null;

  const scores = Array.from({ length: max - min + 1 }, (_, index) => min + index);

  return (
    <fieldset disabled={disabled} className="min-w-0" dir="rtl">
      <legend className="mb-2 text-sm font-semibold text-slate-800">
        דרגו את החוויה שלכם
      </legend>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
        {criteria.map(({ key, label, icon: Icon, colorClass, iconClass = "text-slate-500" }) => {
          const value = Number(values?.[key] ?? min);
          const clamped = Math.min(Math.max(value, min), max);
          const activeColor = colorClass || accentClass;

          return (
            <div
              key={key}
              className="rounded-card border border-slate-200 bg-surface-raised px-3 py-2.5 shadow-card"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  {Icon && (
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-card bg-slate-50 ${iconClass}`}>
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  )}
                  <span className="truncate text-sm font-medium text-slate-800">{label}</span>
                </div>
                <span className="shrink-0 text-xs font-bold tabular-nums text-slate-600" aria-live="polite">
                  {clamped}<span className="font-medium text-slate-400">/{max}</span>
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1" dir="ltr" role="group" aria-label={label}>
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
                      className={`h-7 rounded-button text-xs font-bold transition-all duration-ui ease-ui focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${
                        isSelected
                          ? `${activeColor} text-white shadow-card`
                          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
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
