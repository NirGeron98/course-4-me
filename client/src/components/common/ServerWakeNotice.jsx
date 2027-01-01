import React from "react";
import { Loader2 } from "lucide-react";
import { useServerWaking } from "../../utils/serverWake";

// Shown only when the API is taking long to start, so a slow first sign-in
// is explained rather than looking broken.
const ServerWakeNotice = ({ className = "" }) => {
  const waking = useServerWaking();
  if (!waking) return null;

  return (
    <div
      role="status"
      dir="rtl"
      className={`flex items-start gap-3 p-4 rounded-card border border-brand-soft bg-brand-tint text-brand-strong ${className}`}
    >
      <Loader2 className="w-5 h-5 shrink-0 mt-0.5 animate-spin" aria-hidden="true" />
      <p className="text-sm font-medium">
        השרת מתעורר, זה יכול לקחת עד דקה. אפשר להמשיך כרגיל, ההתחברות תושלם
        אוטומטית.
      </p>
    </div>
  );
};

export default ServerWakeNotice;
