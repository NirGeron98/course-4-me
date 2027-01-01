import React from "react";
import Select from "react-select";
import {
  Award,
  Clock,
  Eye,
  Loader2,
  MessageCircle,
  Star,
  Users,
  Zap,
} from "lucide-react";
import Input from "../common/Input";
import { lecturerSelectStyles } from "../common/selectStyles";
import ReviewRatingSliders from "../common/ReviewRatingSliders";
import AnonymousToggle from "../common/AnonymousToggle";
import Alert from "../common/Alert";

// LecturerReviewFormFields — presentational form body for the lecturer review.
// Consumes state + handlers from useLecturerReviewForm. Holds no business logic.

const RATING_CRITERIA = [
  { key: "clarity", label: "בהירות הוראה", icon: Eye },
  { key: "responsiveness", label: "התחשבות בסטודנטים", icon: Users },
  { key: "availability", label: "זמינות", icon: Clock },
  { key: "organization", label: "ארגון השיעור", icon: Zap },
  { key: "knowledge", label: "עומק הידע", icon: Star },
];


const CoursesPicker = ({
  isEdit,
  loadingCourses,
  courses,
  courseOptions,
  selectedCourseOptions,
  onCoursesChange,
}) => {
  if (loadingCourses) {
    return (
      <div className="flex items-center justify-center py-3 text-muted">
        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
        <span className="mr-2 text-sm">טוען קורסים...</span>
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="text-center py-3 text-muted bg-surface-sunken rounded-card text-sm">
        לא נמצאו קורסים עבור מרצה זה
      </div>
    );
  }

  if (!isEdit && courses.length === 1) {
    const only = courses[0];
    return (
      <div className="p-3 bg-accent-lecturer-tint rounded-card">
        <div className="flex items-center gap-2 text-accent-lecturer">
          <Award className="w-5 h-5" aria-hidden="true" />
          <span className="font-medium">
            {only.title} ({only.courseNumber})
          </span>
        </div>
        <p className="text-xs text-accent-lecturer mt-1">
          הקורס נבחר אוטומטית מכיוון שזה הקורס היחיד של המרצה
        </p>
      </div>
    );
  }

  return (
    <Select
      isMulti
      value={selectedCourseOptions}
      onChange={onCoursesChange}
      options={courseOptions}
      placeholder={isEdit ? "בחר קורסים לעדכון..." : "בחר קורסים..."}
      isSearchable
      classNamePrefix="react-select"
      styles={lecturerSelectStyles}
      noOptionsMessage={() => "לא נמצאו קורסים"}
    />
  );
};

const LecturerReviewFormFields = ({
  formData,
  setField,
  courses,
  courseOptions,
  selectedCourseOptions,
  handleCoursesChange,
  loadingCourses,
  error,
  isEdit,
  onSubmit,
}) => {
  return (
    <form id="lecturer-review-form" onSubmit={onSubmit} className="flex flex-col gap-3" dir="rtl">
      {error && <Alert type="error" message={error} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-end">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5">
            <Award className="w-4 h-4 text-accent-lecturer" aria-hidden="true" />
            {isEdit ? "עדכן קורסים" : courses.length === 1 ? "קורס נבחר אוטומטית" : "בחר קורסים *"}
          </label>
          <CoursesPicker
            isEdit={isEdit}
            loadingCourses={loadingCourses}
            courses={courses}
            courseOptions={courseOptions}
            selectedCourseOptions={selectedCourseOptions}
            onCoursesChange={handleCoursesChange}
          />
        </div>

        <AnonymousToggle
          checked={formData.isAnonymous}
          onChange={(next) => setField("isAnonymous", next)}
        />
      </div>

      <ReviewRatingSliders
        criteria={RATING_CRITERIA}
        tone="lecturer"
        values={formData}
        onChange={(key, next) => setField(key, next)}
      />

      <Input
        as="textarea"
        rows={2}
        label="הערות נוספות (אופציונלי)"
        leftIcon={MessageCircle}
        placeholder="שתף את החוויה שלך מהמרצה..."
        value={formData.comment}
        onChange={(event) => setField("comment", event.target.value)}
        className="resize-none"
      />
    </form>
  );
};

export default LecturerReviewFormFields;
