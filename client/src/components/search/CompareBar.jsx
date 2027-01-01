import React from 'react';
import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';
import Button from '../common/Button';
import { comparisonPath } from '../../utils/courseComparison';

// CompareBar — sticky bar on the search page with the courses picked so far.
const CompareBar = ({ courses, onClear }) => {
  if (courses.length === 0) return null;

  return (
    <div className="sticky bottom-3 z-40 mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-card-lg border border-slate-200 bg-surface-raised p-3 shadow-elevated">
      <p className="min-w-0 truncate text-sm text-slate-700" role="status">
        <span className="font-semibold">{courses.length} להשוואה:</span>{' '}
        {courses.map((course) => course.title).join(', ')}
      </p>
      <div className="flex shrink-0 items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onClear}>נקה</Button>
        <Button
          as={Link}
          to={comparisonPath(courses.map((course) => course.courseNumber))}
          size="sm"
          leftIcon={Scale}
        >
          {courses.length > 1 ? 'השווה' : 'המשך'}
        </Button>
      </div>
    </div>
  );
};

export default CompareBar;
