import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import Button from "../common/Button";

// CourseItem — one course in the "add to tracking" list.
const CourseItem = ({ course, onAdd, isAdding }) => {
  const number = course.courseNumber || course.code;
  const facts = [course.department, number, course.credits && `${course.credits} נק״ז`].filter(Boolean);

  return (
    <div className="flex items-center justify-between gap-4 rounded-card border border-slate-200 bg-surface-raised p-4">
      <div className="min-w-0">
        <Link
          to={`/course/${number}`}
          className="rounded text-lg font-bold leading-snug text-slate-900 hover:text-brand hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {course.title || course.name || "שם הקורס"}
        </Link>
        <p className="text-sm text-muted">{facts.join(" · ")}</p>
      </div>
      <Button
        variant="soft"
        size="sm"
        leftIcon={Plus}
        disabled={isAdding}
        onClick={() => onAdd(course)}
        aria-label={`הוסף למעקב: ${course.title || course.name}`}
      >
        הוסף
      </Button>
    </div>
  );
};

export default CourseItem;
