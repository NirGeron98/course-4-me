import React from "react";
import Select from "react-select";
import {
  Award,
  Clock,
  Heart,
  Loader2,
  MessageCircle,
  ThumbsUp,
  User,
  Zap,
} from "lucide-react";
import Input from "../common/Input";
import selectStyles from "../common/selectStyles";
import ReviewRatingSliders from "../common/ReviewRatingSliders";
import AnonymousToggle from "../common/AnonymousToggle";
import Alert from "../common/Alert";

// CourseReviewFormFields — presentational body of the course review form.
// All state and handlers are injected from useCourseReviewForm.

const RATING_CRITERIA = [
  { key: "interest", label: "עד כמה הקורס מעניין?", icon: Heart },
  { key: "difficulty", label: "עד כמה הקורס קשה?", icon: Zap },
  { key: "workload", label: "כמה זמן השקעת בקורס?", icon: Clock },
  { key: "teachingQuality", label: "איכות ההוראה", icon: Award },
  { key: "recommendation", label: "עד כמה היית ממליץ?", icon: ThumbsUp },
];

const LecturersPicker = ({
  isEdit,
  loadingLecturers,
  lecturers,
  lecturerOptions,
  selectedLecturerOptions,
  onLecturersChange,
}) => {
  if (loadingLecturers) {
    return (
      <div className="flex items-center justify-center py-3 text-muted">
        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
        <span className="mr-2 text-sm">טוען מרצים...</span>
      </div>
    );
  }

  if (lecturers.length === 0) {
    return (
      <div className="text-center py-3 text-muted bg-surface-sunken rounded-card text-sm">
        לא נמצאו מרצים עבור קורס זה
      </div>
    );
  }

  if (!isEdit && lecturers.length === 1) {
    return (
      <div className="p-3 bg-brand-tint rounded-card">
        <div className="flex items-center gap-2 text-brand">
          <User className="w-5 h-5" aria-hidden="true" />
          <span className="font-medium">{lecturers[0].name}</span>
        </div>
        <p className="text-xs text-brand mt-1">
          המרצה נבחר אוטומטית מכיוון שזה המרצה היחיד של הקורס
        </p>
      </div>
    );
  }

  return (
    <Select
      isMulti
      value={selectedLecturerOptions}
      onChange={onLecturersChange}
      options={lecturerOptions}
      placeholder="בחר מרצים..."
      isSearchable
      classNamePrefix="react-select"
      styles={selectStyles}
      noOptionsMessage={() => "לא נמצאו מרצים"}
    />
  );
};

const CourseReviewFormFields = ({
  formId = "course-review-form",
  formData,
  setField,
  lecturers,
  lecturerOptions,
  selectedLecturerOptions,
  handleLecturersChange,
  loadingLecturers,
  error,
  isEdit,
  onSubmit,
}) => {
  return (
    <form id={formId} onSubmit={onSubmit} className="flex flex-col gap-3" dir="rtl">
      {error && <Alert type="error" message={error} />}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-end">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-1.5">
            <User className="w-4 h-4 text-brand" aria-hidden="true" />
            {isEdit ? "עדכן מרצים" : lecturers.length === 1 ? "מרצה נבחר אוטומטית" : "בחר מרצים *"}
          </label>
          <LecturersPicker
            isEdit={isEdit}
            loadingLecturers={loadingLecturers}
            lecturers={lecturers}
            lecturerOptions={lecturerOptions}
            selectedLecturerOptions={selectedLecturerOptions}
            onLecturersChange={handleLecturersChange}
          />
        </div>

        <AnonymousToggle
          checked={formData.isAnonymous}
          onChange={(next) => setField("isAnonymous", next)}
        />
      </div>

      <ReviewRatingSliders
        criteria={RATING_CRITERIA}
        values={formData}
        onChange={(key, next) => setField(key, next)}
      />

      <Input
        as="textarea"
        rows={2}
        label="הערות נוספות (אופציונלי)"
        leftIcon={MessageCircle}
        placeholder="שתף את החוויה שלך מהקורס..."
        value={formData.comment}
        onChange={(event) => setField("comment", event.target.value)}
        className="resize-none"
      />
    </form>
  );
};

export default CourseReviewFormFields;
