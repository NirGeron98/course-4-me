import React from "react";
import { AlertCircle, CheckCircle, Info, X } from "lucide-react";

/**
 * User-friendly alert for success, error, or info.
 * Keeps layout stable and avoids raw error text.
 */
const Alert = ({
  type = "error",
  message,
  onDismiss,
  className = "",
}) => {
  const config = {
    error: {
      icon: AlertCircle,
      tone: "bg-danger-soft text-danger-strong",
    },
    success: {
      icon: CheckCircle,
      tone: "bg-brand-tint text-brand-strong",
    },
    info: {
      icon: Info,
      tone: "bg-brand-tint text-brand-strong",
    },
  };

  const { icon: Icon, tone } = config[type];

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 p-4 rounded-card ${tone} ${className}`}
    >
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
      <p className="flex-1 font-medium">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="flex-shrink-0 p-1 rounded-card hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-1"
          aria-label="סגור"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Alert;
