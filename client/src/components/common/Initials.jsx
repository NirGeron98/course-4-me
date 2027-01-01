import React from 'react';

// Initials — rounded tile with a lecturer's initials, used wherever a lecturer
// is shown.
const SIZES = {
  sm: 'h-8 w-8 rounded-button text-xs',
  md: 'h-14 w-14 rounded-card text-lg',
  lg: 'h-20 w-20 rounded-card-lg text-2xl sm:h-32 sm:w-32 sm:rounded-hero sm:text-5xl',
};

export const getInitials = (name = '') =>
  name
    .replace(/^(ד"ר|ד״ר|פרופ'|פרופ׳|פרופסור|מר|גב'|גב׳)\s+/, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('');

const Initials = ({ name, size = 'md', solid = false }) => (
  <span
    aria-hidden="true"
    className={`flex shrink-0 items-center justify-center font-bold ${SIZES[size] || SIZES.md} ${
      solid
        ? 'bg-purple-600 text-white dark:bg-lecturer-line dark:text-purple-ink'
        : 'bg-accent-lecturer-tint text-accent-lecturer'
    }`}
  >
    {getInitials(name)}
  </span>
);

export default Initials;
