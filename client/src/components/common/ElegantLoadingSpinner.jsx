import React from "react";
import { Loader2 } from "lucide-react";

// Elegant loading spinner component
const ElegantLoadingSpinner = ({ message = "טוען...", size = "large" }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center p-8  animate-fadeIn">
        <div className="animate-spin mb-4">
          {size === "large" ? (
            <Loader2 className="h-9 w-9 text-brand" />
          ) : (
            <Loader2 className="h-7 w-7 text-brand" />
          )}
        </div>
        <p className="text-muted animate-fadeIn">
          {message}
        </p>
      </div>
    </div>
  );
};

// Secondary loading indicator for background operations
export const ElegantSecondaryLoading = ({ message = "מרענן נתונים..." }) => {
  return (
    <div className="fixed bottom-4 left-4 bg-surface-raised p-3 rounded-card border border-slate-200 shadow-elevated flex items-center space-x-3 z-50 rtl:space-x-reverse">
      <div className="animate-spin">
        <Loader2 className="w-5 h-5 text-brand" />
      </div>
      <span className="text-sm font-medium text-slate-700">{message}</span>
    </div>
  );
};

export default ElegantLoadingSpinner;
