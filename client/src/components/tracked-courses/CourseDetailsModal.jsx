import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getLecturerSlug } from "../../utils/slugUtils";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";
import Initials from "../common/Initials";
import { PreviewFacts, PreviewScore, PreviewSection } from "../common/PreviewParts";

const LECTURER_CLASS =
  "flex items-center gap-2.5 rounded-button bg-accent-lecturer-tint py-1.5 pl-3.5 pr-1.5 font-medium text-slate-900";

const CourseDetailsModal = ({ course, onClose }) => {
  const navigate = useNavigate();
  if (!course) return null;

  // Navigate to course page
  const handleGoToCourse = () => {
    navigate(`/course/${course.courseNumber}`);
    onClose(); // Close modal after navigation
  };

  const lecturers = [course.lecturer || course.lecturers || []]
    .flat()
    .map((lecturer) => (typeof lecturer === "string" ? { name: lecturer } : lecturer))
    .filter((lecturer) => lecturer?.name);
  // Course descriptions commonly contain blank spacer lines. Collapse them so
  // the same information takes only the space it needs in the compact modal.
  const description = (course.description || course.summary || "").replace(/\s*\n\s*\n+\s*/g, "\n").trim();

  return (
    <Modal
      isOpen
      onClose={onClose}
      tone="course"
      title={course.title || course.name || "שם הקורס"}
      description={course.department}
      headerExtra={<PreviewScore rating={course.averageRating} count={course.ratingsCount} />}
      size="lg"
    >
      <PreviewFacts
        items={[
          { label: "מספר קורס", value: course.courseNumber || course.code },
          { label: "נקודות זכות", value: course.credits },
          { label: "מוסד", value: course.academicInstitution || course.university },
        ]}
      />

      {lecturers.length > 0 && (
        <PreviewSection title={lecturers.length > 1 ? "מי מלמד" : "מרצה"}>
          <ul className="flex flex-wrap gap-2">
            {lecturers.map((lecturer) => (
              <li key={lecturer._id || lecturer.name}>
                {lecturer._id ? (
                  <Link
                    to={`/lecturer/${getLecturerSlug(lecturer)}`}
                    onClick={onClose}
                    className={`${LECTURER_CLASS} transition-colors duration-ui hover:bg-accent-lecturer-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer`}
                  >
                    <Initials name={lecturer.name} size="sm" solid />
                    {lecturer.name}
                  </Link>
                ) : (
                  <span className={LECTURER_CLASS}>
                    <Initials name={lecturer.name} size="sm" solid />
                    {lecturer.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </PreviewSection>
      )}

      {description && (
        <PreviewSection title="על הקורס">
          <p className="whitespace-pre-line leading-relaxed text-slate-700">{description}</p>
        </PreviewSection>
      )}

      {course.prerequisites && (
        <PreviewSection title="דרישות קדם">
          <p className="text-slate-700">{course.prerequisites}</p>
        </PreviewSection>
      )}

      <ModalFooter className="-mx-4 -mb-4 mt-6 sm:-mx-6 sm:-mb-5">
        <Button variant="secondary" size="lg" onClick={onClose}>
          סגור
        </Button>
        <Button size="lg" onClick={handleGoToCourse} rightIcon={ArrowLeft}>
          {course.ratingsCount > 0 ? "לכל הביקורות" : "לעמוד הקורס"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default CourseDetailsModal;
