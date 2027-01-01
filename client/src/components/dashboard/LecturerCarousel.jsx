import React, { useState } from 'react';
import { Users } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import LecturerCard from '../common/LecturerCard';
import LecturerDetailsModal from '../tracked-lecturers/LecturerDetailsModal';
import CarouselSection from './CarouselSection';

const LecturerCarousel = ({
  lecturers,
  courses,
  visibleLecturers,
  carouselIndex,
  onPrev,
  onNext,
  visibleCount = 3,
}) => {
  const [selectedLecturer, setSelectedLecturer] = useState(null);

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
            tone="lecturer"
            title="אין מרצים להצגה"
            description="מרצים יופיעו כאן כאשר ייטענו ממערכת."
          />
        }
      >
        {visibleLecturers.map((lecturer) => (
          <LecturerCard key={lecturer._id} lecturer={lecturer} onClick={() => setSelectedLecturer(lecturer)} />
        ))}
      </CarouselSection>

      {selectedLecturer && (
        <LecturerDetailsModal
          lecturer={selectedLecturer}
          courses={courses}
          onClose={() => setSelectedLecturer(null)}
        />
      )}
    </>
  );
};

export default LecturerCarousel;
