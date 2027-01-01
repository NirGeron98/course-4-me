import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getLecturerDepartments } from "../../utils/lecturerUtils";
import { getLecturerSlug } from "../../utils/slugUtils";
import Modal, { ModalFooter } from "../common/Modal";
import Button from "../common/Button";
import CourseRow from "../common/CourseRow";
import Initials from "../common/Initials";
import { PreviewFacts, PreviewScore, PreviewSection } from "../common/PreviewParts";

const MAX_COURSES = 4;

// LecturerDetailsModal — lecturer preview. Pass `courses` (any course list) to
// also show what this lecturer teaches.
const LecturerDetailsModal = ({ lecturer, courses = [], onClose }) => {
  const navigate = useNavigate();
  if (!lecturer) return null;

  const taught = courses.filter((course) =>
    (course.lecturers || []).some((entry) => (entry?._id || entry) === lecturer._id)
  );
  const hiddenCount = taught.length - MAX_COURSES;

  const handleGoToLecturer = () => {
    navigate(`/lecturer/${getLecturerSlug(lecturer)}`);
    onClose();
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      tone="lecturer"
      leading={<Initials name={lecturer.name} size="lg" solid />}
      title={lecturer.name}
      description={getLecturerDepartments(lecturer).join(", ")}
      headerExtra={<PreviewScore rating={lecturer.averageRating} count={lecturer.ratingsCount} tone="lecturer" />}
      size="lg"
    >
      <PreviewFacts
        items={[
          { label: "קורסים", value: taught.length || null },
          { label: "מוסד", value: lecturer.academicInstitution },
          { label: "אימייל", value: lecturer.email, dir: "ltr" },
        ]}
      />

      {taught.length > 0 && (
        <PreviewSection title="קורסים בהוראת המרצה">
          <div className="divide-y divide-slate-200 overflow-hidden rounded-card border border-slate-200">
            {taught.slice(0, MAX_COURSES).map((course) => (
              <CourseRow key={course._id} course={course} onClick={onClose} />
            ))}
          </div>
          {hiddenCount > 0 && <p className="mt-2 text-sm text-muted">ועוד {hiddenCount} בעמוד המרצה</p>}
        </PreviewSection>
      )}

      <ModalFooter className="-mx-4 -mb-4 mt-6 sm:-mx-6 sm:-mb-5">
        <Button variant="secondary" size="lg" onClick={onClose}>
          סגור
        </Button>
        <Button variant="lecturer" size="lg" onClick={handleGoToLecturer} rightIcon={ArrowLeft}>
          {lecturer.ratingsCount > 0 ? "לכל הביקורות" : "לעמוד המרצה"}
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default LecturerDetailsModal;
