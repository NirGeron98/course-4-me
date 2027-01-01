import React from 'react';

// CardTop — the tinted upper part of a course (green) or lecturer (purple)
// card. The white part under it holds the rating.
const TONES = {
  course: 'bg-brand-tint',
  lecturer: 'bg-accent-lecturer-tint',
};

const CardTop = ({ tone = 'course', className = '', children }) => (
  <span className={`block w-full flex-1 p-5 ${TONES[tone] || TONES.course} ${className}`.trim()}>{children}</span>
);

export const CARD_SHELL =
  'flex h-full w-full flex-col overflow-hidden rounded-card-lg border border-slate-200 bg-surface-raised text-right transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:transform-none';

export default CardTop;
