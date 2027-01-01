import React, { useState } from 'react';
import { Users, ChevronLeft, ChevronRight, User, Building, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getLecturerSlug } from '../../utils/slugUtils';
import EmptyState from '../common/EmptyState';
import RatingBadge from '../common/RatingBadge';
import ConfirmDialog from '../common/ConfirmDialog';

// Newer lecturers have a `departments` array; older ones a `department` string.
const getDepartmentNames = (lecturer) =>
  (lecturer.departments || []).map((d) => d?.name).filter(Boolean).join(', ') ||
  lecturer.department;

const LecturerCarousel = ({
  lecturers,
  visibleLecturers,
  carouselIndex,
  onPrev,
  onNext,
  setCarouselIndex,
  visibleCount = 3,
}) => {
  const navigate = useNavigate();
  const [selectedLecturer, setSelectedLecturer] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const isEmpty = lecturers.length === 0;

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

  const renderPaginationDots = () => {
    if (lecturers.length <= visibleCount) return null;

    const totalPages = Math.ceil(lecturers.length / visibleCount);
    const currentPage = Math.floor(carouselIndex / visibleCount);

    if (totalPages <= 8) {
      return Array.from({ length: totalPages }).map((_, index) => (
        <button
          key={index}
          onClick={() => setCarouselIndex(index * visibleCount)}
          className={`w-2 h-2 rounded-full transition-colors flex-shrink-0 ${currentPage === index ? 'bg-purple-600' : 'bg-gray-300'
            }`}
        />
      ));
    }

    const dots = [];
    const maxVisibleDots = 5;
    let startPage = Math.max(0, currentPage - Math.floor(maxVisibleDots / 2));
    let endPage = Math.min(totalPages - 1, startPage + maxVisibleDots - 1);

    if (endPage - startPage < maxVisibleDots - 1) {
      startPage = Math.max(0, endPage - maxVisibleDots + 1);
    }

    if (startPage > 0) {
      dots.push(
        <button
          key={0}
          onClick={() => setCarouselIndex(0)}
          className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0"
        />
      );
      if (startPage > 1) {
        dots.push(
          <span key="start-ellipsis" className="text-gray-400 text-xs px-1 flex-shrink-0">
            ...
          </span>
        );
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      dots.push(
        <button
          key={i}
          onClick={() => setCarouselIndex(i * visibleCount)}
          className={`w-2 h-2 rounded-full transition-colors flex-shrink-0 ${currentPage === i ? 'bg-purple-600' : 'bg-gray-300'
            }`}
        />
      );
    }

    if (endPage < totalPages - 1) {
      if (endPage < totalPages - 2) {
        dots.push(
          <span key="end-ellipsis" className="text-gray-400 text-xs px-1 flex-shrink-0">
            ...
          </span>
        );
      }
      dots.push(
        <button
          key={totalPages - 1}
          onClick={() => setCarouselIndex((totalPages - 1) * visibleCount)}
          className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0"
        />
      );
    }

    return dots;
  };

  return (
    <>
      <section className="bg-white rounded-card-lg p-4 sm:p-6 shadow-card border border-gray-100 transition-shadow duration-ui hover:shadow-card-hover" aria-labelledby="lecturers-system-heading">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 id="lecturers-system-heading" className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
            <Users className="w-6 h-6 text-purple-600" aria-hidden="true" />
            מרצים במערכת
          </h2>
          {!isEmpty && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onPrev}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-ui focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 disabled:opacity-50"
                disabled={lecturers.length <= visibleCount}
                aria-label="הקודם"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
              <button
                type="button"
                onClick={onNext}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-ui focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 disabled:opacity-50"
                disabled={lecturers.length <= visibleCount}
                aria-label="הבא"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          )}
        </div>

        {isEmpty ? (
          <EmptyState
            icon={Users}
            title="אין מרצים להצגה"
            description="מרצים יופיעו כאן כאשר ייטענו ממערכת."
          />
        ) : (
        <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {visibleLecturers.map((lecturer) => (
            <div
              key={lecturer._id}
              onClick={() => handleLecturerClick(lecturer)}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-card-lg p-5 border border-purple-200 hover:shadow-card-hover transition-all duration-ui cursor-pointer group"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleLecturerClick(lecturer); } }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-200 rounded-full p-2 group-hover:bg-purple-300 transition-colors">
                  <User className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-purple-700 transition-colors">
                  {lecturer.name}
                </h3>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                {getDepartmentNames(lecturer) && (
                  <div className="flex items-center gap-2">
                    <Building className="w-4 h-4 shrink-0 text-purple-500" />
                    <span className="truncate">{getDepartmentNames(lecturer)}</span>
                  </div>
                )}
                <p className="truncate">{lecturer.email}</p>
                <RatingBadge rating={lecturer.averageRating} count={lecturer.ratingsCount} />
              </div>

              {/* Click indicator */}
              <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-purple-600 font-medium flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" />
                  לחץ לצפייה בפרופיל
                </span>
              </div>
            </div>
          ))}
        </div>

        {lecturers.length > visibleCount && (
          <div className="flex justify-center mt-4">
            <div className="flex items-center gap-2 max-w-full overflow-hidden px-4">
              {renderPaginationDots()}
            </div>
          </div>
        )}
        </>
        )}
      </section>

      {/* Confirmation Modal */}
      {showModal && selectedLecturer && (
        <ConfirmDialog
          isOpen
          onClose={closeModal}
          onConfirm={handleConfirm}
          title="צפייה בפרופיל מרצה"
          confirmLabel="עבור לפרופיל"
          confirmIcon={ExternalLink}
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-purple-100 rounded-full p-3">
              <User className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-800">{selectedLecturer.name}</h4>
              <p className="text-gray-600 text-sm">{getDepartmentNames(selectedLecturer)}</p>
            </div>
          </div>

          <div className="bg-purple-50 rounded-card p-4">
            <p className="text-gray-700 text-center">
              האם תרצה לעבור לעמוד הפרופיל של המרצה <span className="font-semibold">{selectedLecturer.name}</span>?
            </p>
            <p className="text-gray-500 text-sm text-center mt-2">
              בעמוד הפרופיל תוכל לראות פרטים נוספים, ביקורות ודירוגים
            </p>
          </div>
        </ConfirmDialog>
      )}
    </>
  );
};

export default LecturerCarousel;