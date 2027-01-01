import React from "react";
import Button from "./Button";

// EmptyState — one full-width row (icon, text, optional action) for a list or
// section with nothing in it, so an empty section stays short and lines up
// with the cards around it. `tone="lecturer"` uses the purple accent.
const TONES = {
  course: { icon: "bg-brand-tint text-brand", button: "primary" },
  lecturer: { icon: "bg-accent-lecturer-tint text-accent-lecturer", button: "lecturer" },
};

const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  tone = "course",
  className = "",
}) => {
  const styles = TONES[tone] || TONES.course;

  return (
    <div
      className={`flex flex-col items-start gap-4 rounded-card-lg border border-slate-200 bg-surface-raised p-5 text-right sm:flex-row sm:items-center sm:gap-5 sm:p-6 ${className}`.trim()}
      role="status"
      aria-label={title}
    >
      {Icon && (
        <div className={`shrink-0 rounded-card p-3.5 ${styles.icon}`} aria-hidden="true">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        {description && <p className="mt-0.5 text-muted">{description}</p>}
      </div>
      {actionLabel && onAction && (
        <Button variant={styles.button} onClick={onAction} className="w-full shrink-0 sm:w-auto">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
