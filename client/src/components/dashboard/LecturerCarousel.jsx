import React, { useState } from 'react';
import { Users, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getLecturerSlug } from '../../utils/slugUtils';
import { getLecturerDepartments } from '../../utils/lecturerUtils';
import EmptyState from '../common/EmptyState';
import RatingBadge from '../common/RatingBadge';
import Initials from '../common/Initials';
import CarouselSection from './CarouselSection';
import ConfirmDialog from '../common/ConfirmDialog';

const getDepartmentNames = (lecturer) => getLecturerDepartments(lecturer).join(', ');

const LecturerCarousel = ({
  lecturers,
  visibleLecturers,
  carouselIndex,
  onPrev,
  onNext,
  visibleCount = 3,
}) => {
  const navigate = useNavigate();
  const [selectedLecturer, setSelectedLecturer] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleLecturerClick = (lecturer) => {
    setSelectedLecturer(lecturer);
    setShowModal(true);
  };

  const handleConfirm = () => {
    if (selectedLecturer) {
      navigate(`/lecturer/${getLecturerSlug(selectedLecturer)}`);
    }
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedLecturer(null);
  };

  return (
    <>
      <CarouselSection
        id="lecturers-system-heading"
        title="מרצים במערכת"
        total={lecturers.length}
        visibleCount={visibleCount}
        index={carouselIndex}
        onPrev={onPrev}
        onNext={onNext}
        allHref="/search?type=lecturers"
        empty={
          <EmptyState
            icon={Users}
            title="אין מרצים להצגה"
            description="מרצים יופיעו כאן כאשר ייטענו ממערכת."
          />
        }
      >
        {visibleLecturers.map((lecturer) => (
          <button
            key={lecturer._id}
            type="button"
            onClick={() => handleLecturerClick(lecturer)}
            className="flex w-full items-center gap-3.5 rounded-card-lg border border-slate-200 bg-surface-raised p-4 text-right transition-all duration-ui ease-ui hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer motion-reduce:transform-none"
          >
            <Initials name={lecturer.name} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-lg font-bold leading-snug text-slate-900">{lecturer.name}</span>
              <span className="block truncate text-sm text-muted">{getDepartmentNames(lecturer)}</span>
              <span className="block text-sm text-muted">
                {lecturer.ratingsCount > 0 ? `${lecturer.ratingsCount} ביקורות` : 'אין דירוג עדיין'}
              </span>
            </span>
            {Number(lecturer.averageRating) > 0 && <RatingBadge rating={lecturer.averageRating} />}
          </button>
        ))}
      </CarouselSection>

      {/* Confirmation Modal */}
      {showModal && selectedLecturer && (
        <ConfirmDialog
          isOpen
          onClose={closeModal}
          onConfirm={handleConfirm}
          title="צפייה בפרופיל מרצה"
          confirmLabel="עבור לפרופיל"
          confirmIcon={ExternalLink}
          variant="lecturer"
        >
          <div className="flex items-center gap-4 mb-4">
            <Initials name={selectedLecturer.name} />
            <div>
              <h4 className="text-lg font-semibold text-slate-800">{selectedLecturer.name}</h4>
              <p className="text-slate-600 text-sm">{getDepartmentNames(selectedLecturer)}</p>
            </div>
          </div>

          <div className="bg-accent-lecturer-tint rounded-card p-4">
            <p className="text-slate-700 text-center">
              האם תרצה לעבור לעמוד הפרופיל של המרצה <span className="font-semibold">{selectedLecturer.name}</span>?
            </p>
            <p className="text-slate-500 text-sm text-center mt-2">
              בעמוד הפרופיל תוכל לראות פרטים נוספים, ביקורות ודירוגים
            </p>
          </div>
        </ConfirmDialog>
      )}
    </>
  );
};

export default LecturerCarousel;