import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';

const TYPES = [
  { value: 'courses', label: 'קורסים', icon: BookOpen },
  { value: 'lecturers', label: 'מרצים', icon: GraduationCap },
];

// SearchTypeToggle — segmented control placed on the page banner.
const SearchTypeToggle = ({ searchType, onSearchTypeChange }) => (
  <div className="flex w-full max-w-sm gap-1 rounded-card bg-white/15 p-1" role="group" aria-label="סוג חיפוש">
    {TYPES.map(({ value, label, icon: Icon }) => (
      <button
        key={value}
        type="button"
        onClick={() => onSearchTypeChange(value)}
        aria-pressed={searchType === value}
        className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-button px-4 font-semibold transition-colors duration-ui focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          searchType === value ? 'bg-lime text-ink' : 'text-white hover:bg-white/10'
        }`}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
        {label}
      </button>
    ))}
  </div>
);

export default SearchTypeToggle;
