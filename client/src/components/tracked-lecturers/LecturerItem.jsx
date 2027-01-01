import React from "react";
import { Info, Plus } from "lucide-react";
import Button from "../common/Button";
import Initials from "../common/Initials";
import RatingBadge from "../common/RatingBadge";

// LecturerItem — one lecturer in the "add to tracking" list.
const LecturerItem = ({ lecturer, onViewDetails, onAdd, isAdding }) => (
  <div className="flex items-center justify-between gap-4 rounded-card border border-slate-200 bg-surface-raised p-4">
    <div className="flex min-w-0 items-center gap-3">
      <Initials name={lecturer.name} />
      <div className="min-w-0">
        <p className="text-lg font-bold leading-snug text-slate-900">{lecturer.name}</p>
        {lecturer.department && <p className="truncate text-sm text-muted">{lecturer.department}</p>}
      </div>
    </div>

    <div className="flex shrink-0 items-center gap-2">
      {lecturer.averageRating > 0 && <RatingBadge rating={lecturer.averageRating} size="sm" />}
      {onViewDetails && (
        <button
          type="button"
          onClick={() => onViewDetails(lecturer)}
          disabled={isAdding}
          className="flex h-10 w-10 items-center justify-center rounded-button text-slate-600 transition-colors duration-ui hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer disabled:opacity-50"
          title="הצג פרטים"
          aria-label={`הצג פרטים: ${lecturer.name}`}
        >
          <Info className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      <Button
        variant="lecturer"
        size="sm"
        leftIcon={Plus}
        disabled={isAdding}
        onClick={() => onAdd(lecturer._id || lecturer.id)}
        aria-label={`הוסף למעקב: ${lecturer.name}`}
      >
        הוסף
      </Button>
    </div>
  </div>
);

export default LecturerItem;
