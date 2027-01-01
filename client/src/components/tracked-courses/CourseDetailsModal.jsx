import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";
import RatingBadge from "../common/RatingBadge";

const CourseDetailsModal = ({ course, onClose }) => {
  const navigate = useNavigate();
  if (!course) return null;

  // Helper function to get lecturer name
  const getLecturerName = (lecturer) => {
    if (!lecturer) return null;
    if (typeof lecturer === 'string') return lecturer;
    if (typeof lecturer === 'object') return lecturer.name;
    return null;
  };

  // Helper function to get multiple lecturers if array
  const getAllLecturers = (lecturers) => {
    if (!lecturers) return [];
    if (Array.isArray(lecturers)) return lecturers;
    return [lecturers];
  };

  // Navigate to course page
  const handleGoToCourse = () => {
    navigate(`/course/${course.courseNumber}`);
    onClose(); // Close modal after navigation
  };

  const allLecturers = getAllLecturers(course.lecturer || course.lecturers);
  const description = course.description || course.summary || "";
  // Course descriptions commonly contain blank spacer lines. Collapse them so
  // the same information takes only the space it needs in the compact modal.
  const formattedDescription = description.replace(/\s*\n\s*\n+\s*/g, "\n").trim();

  const facts = [
    course.department,
    course.courseNumber || course.code,
    course.credits && `${course.credits} נק"ז`,
    course.academicInstitution || course.university,
  ].filter(Boolean);
  const lecturerNames = allLecturers.map(getLecturerName).filter(Boolean);

  return (
    <Modal
      isOpen
      onClose={onClose}
      title={course.title || course.name || "שם הקורס"}
      description={facts.join(" · ")}
      size="lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {lecturerNames.length > 0 && (
          <p className="min-w-0 text-slate-800">
            <span className="font-bold text-slate-900">{lecturerNames.length > 1 ? "מלמדים: " : "מרצה: "}</span>
            {lecturerNames.join(", ")}
          </p>
        )}
        <RatingBadge rating={course.averageRating} count={course.ratingsCount} size="lg" />
      </div>

      {course.prerequisites && (
        <p className="mt-4 text-slate-800">
          <span className="font-bold text-slate-900">דרישות קדם: </span>
          {course.prerequisites}
        </p>
      )}

      {formattedDescription && (
        <div className="mt-5">
          <h3 className="mb-1.5 font-bold text-slate-900">על הקורס</h3>
          <p className="whitespace-pre-line leading-relaxed text-slate-700">{formattedDescription}</p>
        </div>
      )}

      <ModalFooter className="-mx-4 -mb-4 mt-6 sm:-mx-6 sm:-mb-5">
        <Button variant="secondary" size="lg" onClick={onClose}>
          סגור
        </Button>
        <Button size="lg" onClick={handleGoToCourse} rightIcon={ArrowLeft}>
          מעבר לדף הקורס
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CourseDetailsModal;
