import React from "react";
import { useNavigate } from "react-router-dom";
import { X, BookOpen, Building, Hash, FileText, Award, Users, ArrowLeft } from "lucide-react";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";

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

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="xl"
      showCloseButton={false}
      scrollable={false}
      className="sm:!max-h-[calc(100dvh-2rem)]"
    >
        {/* Compact header: all identifying course information stays above the fold. */}
        <div className="bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 px-4 py-4 sm:px-6 sm:py-5 relative -mx-4 sm:-mx-6 -mt-4 sm:-mt-5">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 left-4 text-white hover:text-emerald-200 transition-all duration-ui bg-white/20 rounded-full p-2 hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-600"
            aria-label="סגור"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Course Title and Main Info */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="bg-white/25 rounded-card-lg p-2 flex-shrink-0">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h2 id="course-modal-title" className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                {course.title || course.name || "שם הקורס"}
              </h2>
            </div>

            {/* Compact info badges */}
            <div className="flex flex-wrap justify-center gap-2 mb-3">
              {/* Course Number */}
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                <Hash className="w-4 h-4 text-white" />
                <span className="text-white font-medium text-sm">
                  {course.courseNumber || course.code || "לא זמין"}
                </span>
              </div>

              {/* Credits */}
              {course.credits && (
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Award className="w-4 h-4 text-white" />
                  <span className="text-white font-medium text-sm">
                    {course.credits} נק"ז
                  </span>
                </div>
              )}

              {/* Academic Institution */}
              {(course.academicInstitution || course.university) && (
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Building className="w-4 h-4 text-white" />
                  <span className="text-white font-medium text-sm">
                    {course.academicInstitution || course.university}
                  </span>
                </div>
              )}
            </div>

            {/* Lecturer names flow horizontally, rather than taking a tall vertical block. */}
            {allLecturers.length > 0 && (
              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-card px-3 py-2 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                  <div className="flex items-center gap-2 text-white font-semibold">
                  <div className="bg-white/20 rounded-card p-1.5">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-sm">
                    {allLecturers.length > 1 ? 'מרצים' : 'מרצה'}
                  </h3>
                  </div>
                  {allLecturers.map((lecturer, index) => (
                    <span key={index} className="text-white text-sm font-medium">
                      {getLecturerName(lecturer)}
                      {index < allLecturers.length - 1 && <span className="mr-2 text-white/60">•</span>}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="py-3 sm:py-4">
          {/* Secondary Info Row - Compact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3 sm:mb-4">
            {/* Department */}
            {course.department && (
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-card p-3 border border-indigo-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="bg-indigo-100 rounded-card p-1.5">
                    <Building className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">מחלקה</h3>
                </div>
                <p className="text-gray-700 text-right font-medium">{course.department}</p>
              </div>
            )}

            {/* Prerequisites */}
            {course.prerequisites && (
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-card p-3 border border-amber-100">
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="bg-amber-100 rounded-card p-1.5">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm">דרישות קדם</h3>
                </div>
                <p className="text-gray-700 text-right font-medium text-sm">
                  {course.prerequisites}
                </p>
              </div>
            )}
          </div>

          {/* Course Description */}
          {description && (
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-card-lg p-4 border border-emerald-100 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-card p-2 shadow-card">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
                  תיאור הקורס
                </h3>
              </div>

              <p className="text-gray-700 text-right leading-5 whitespace-pre-line text-[13px] sm:text-sm font-medium">
                {formattedDescription}
              </p>
            </div>
          )}
        </div>

        <ModalFooter className="-mx-4 sm:-mx-6 -mb-4 sm:-mb-5">
          <Button variant="secondary" onClick={onClose}>
            סגור
          </Button>
          <Button variant="primary" onClick={handleGoToCourse} rightIcon={ArrowLeft}>
            מעבר לדף הקורס
          </Button>
        </ModalFooter>
    </Modal>
  );
};

export default CourseDetailsModal;
