import React from "react";
import Button from "./Button";

/**
 * Reusable empty state for lists and sections.
 * Provides consistent messaging and optional CTA without changing behavior.
 */
const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center py-10 px-6 text-center rounded-card-lg border border-slate-200 bg-surface-raised ${className}`}
      role="status"
      aria-label={title}
    >
      {Icon && (
        <div className="mb-4 rounded-card bg-brand-tint p-3.5 text-brand" aria-hidden="true">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <h3 className="text-lg font-bold text-slate-900 mb-1">{title}</h3>
      {description && (
        <p className="max-w-sm text-muted">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
