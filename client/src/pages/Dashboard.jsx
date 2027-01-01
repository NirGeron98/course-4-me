import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CourseDetailsModal from "../components/tracked-courses/CourseDetailsModal";
import WelcomeHeader from "../components/dashboard/WelcomeHeader";
import TrackedCoursesList from "../components/dashboard/TrackedCoursesList";
import CourseCarousel from "../components/dashboard/CourseCarousel";
import LecturerCarousel from "../components/dashboard/LecturerCarousel";
import { ElegantSecondaryLoading } from "../components/common/ElegantLoadingSpinner";
import { SkeletonSection } from "../components/common/Skeleton";
import PageLayout from "../components/common/PageLayout";
import { apiFetch, useApi } from "../hooks/useApi";
import { useCourses } from "../hooks/useCourses";
import { useTrackedCourses } from "../hooks/useTrackedCourses";
import useResponsiveVisibleCount from "../hooks/useResponsiveVisibleCount";
import { byRating } from "../utils/searchFilters";
import { COURSE_MUTATED_EVENT } from "../contexts/CourseDataContext";

// Dashboard page. All data fetching is delegated to hooks under /hooks, so this
// file only orchestrates UI state (carousels, modal, title) and composition.
const Dashboard = () => {
  const navigate = useNavigate();

  const userFullName =
    typeof window !== "undefined"
      ? localStorage.getItem("userFullName") || ""
      : "";

  // Feature hooks — one call per logical resource.
  const {
    courses: fetchedCourses,
    loading: coursesLoading,
    refetch: refetchCourses,
  } = useCourses();

  // Rated entries open both carousels; the many unrated ones follow.
  const allCourses = useMemo(() => [...fetchedCourses].sort(byRating), [fetchedCourses]);

  const {
    trackedCourses,
    loading: trackedCoursesLoading,
    refetch: refetchTrackedCourses,
  } = useTrackedCourses();

  // Inline one-off resource (lecturers) via the base useApi hook.
  // Kept inline instead of a dedicated feature hook because it is only read here.
  const {
    data: lecturersData,
    loading: lecturersLoading,
    refetch: refetchLecturers,
  } = useApi(
    ({ signal }) => apiFetch("/api/lecturers", { signal }),
    []
  );
  const lecturers = useMemo(
    () => (Array.isArray(lecturersData) ? [...lecturersData].sort(byRating) : []),
    [lecturersData]
  );

  // UI-only state.
  const visibleCount = useResponsiveVisibleCount();
  const [isSecondaryLoading, setIsSecondaryLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [courseCarouselIndex, setCourseCarouselIndex] = useState(0);
  const [lecturerCarouselIndex, setLecturerCarouselIndex] = useState(0);
  const [trackedCarouselIndex, setTrackedCarouselIndex] = useState(0);

  // Expose a global refresh hook so legacy code (review modals, etc.) can force a
  // reload of every dashboard resource. Kept for backward compatibility.
  const refreshAll = useCallback(async () => {
    setIsSecondaryLoading(true);
    try {
      await Promise.all([
        refetchCourses(),
        refetchTrackedCourses(),
        refetchLecturers(),
      ]);
    } finally {
      setIsSecondaryLoading(false);
    }
  }, [
    refetchCourses,
    refetchTrackedCourses,
    refetchLecturers,
  ]);

  useEffect(() => {
    window.refreshDashboardData = refreshAll;
    return () => {
      delete window.refreshDashboardData;
    };
  }, [refreshAll]);

  // Global `courseMutated` broadcast — fired by any review/follow/unfollow
  // mutation via `CourseDataContext.broadcastCourseMutation`. When it fires
  // we refresh the dashboard slices that surface course aggregates so the
  // carousels and tracked list stay in sync without
  // a manual reload.
  useEffect(() => {
    const handleCourseMutated = () => {
      refetchCourses();
      refetchTrackedCourses();
    };
    window.addEventListener(COURSE_MUTATED_EVENT, handleCourseMutated);
    return () => {
      window.removeEventListener(COURSE_MUTATED_EVENT, handleCourseMutated);
    };
  }, [refetchCourses, refetchTrackedCourses]);

  useEffect(() => {
    document.title = "דף הבית - Course4Me";
    return () => {
      document.title = "Course4Me";
    };
  }, []);

  // Carousel auto-scroll — UI behavior, not data fetching.
  useEffect(() => {
    if (allCourses.length <= visibleCount) return undefined;
    const interval = setInterval(() => {
      setCourseCarouselIndex((prev) =>
        prev >= allCourses.length - visibleCount ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(interval);
  }, [allCourses.length, visibleCount]);

  useEffect(() => {
    if (lecturers.length <= visibleCount) return undefined;
    const interval = setInterval(() => {
      setLecturerCarouselIndex((prev) =>
        prev >= lecturers.length - visibleCount ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [lecturers.length, visibleCount]);

  const handleCourseClick = (course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleTrackedCourseClick = (trackedCourse) => {
    const course = trackedCourse?.course;
    if (course) handleCourseClick(course);
  };

  const handleCourseCarouselPrev = () =>
    setCourseCarouselIndex((prev) =>
      prev <= 0 ? Math.max(0, allCourses.length - visibleCount) : prev - 1
    );
  const handleCourseCarouselNext = () =>
    setCourseCarouselIndex((prev) =>
      prev >= allCourses.length - visibleCount ? 0 : prev + 1
    );
  const handleLecturerCarouselPrev = () =>
    setLecturerCarouselIndex((prev) =>
      prev <= 0 ? Math.max(0, lecturers.length - visibleCount) : prev - 1
    );
  const handleLecturerCarouselNext = () =>
    setLecturerCarouselIndex((prev) =>
      prev >= lecturers.length - visibleCount ? 0 : prev + 1
    );
  const handleTrackedPrev = () =>
    setTrackedCarouselIndex((prev) =>
      prev <= 0 ? Math.max(0, trackedCourses.length - visibleCount) : prev - 1
    );
  const handleTrackedNext = () =>
    setTrackedCarouselIndex((prev) =>
      prev >= trackedCourses.length - visibleCount ? 0 : prev + 1
    );

  const visibleCourses = allCourses.slice(
    courseCarouselIndex,
    courseCarouselIndex + visibleCount
  );
  const visibleLecturers = lecturers.slice(
    lecturerCarouselIndex,
    lecturerCarouselIndex + visibleCount
  );
  const visibleTrackedCourses = trackedCourses.slice(
    trackedCarouselIndex,
    trackedCarouselIndex + visibleCount
  );

  return (
    <PageLayout
      header={
        <>
          {isSecondaryLoading && (
            <ElegantSecondaryLoading message="מרענן נתונים..." />
          )}
          <WelcomeHeader userName={userFullName} />
        </>
      }
    >
      {trackedCoursesLoading ? (
        <SkeletonSection />
      ) : (
      <TrackedCoursesList
        trackedCourses={trackedCourses}
        visibleCourses={visibleTrackedCourses}
        visibleCount={visibleCount}
        carouselIndex={trackedCarouselIndex}
        onPrev={handleTrackedPrev}
        onNext={handleTrackedNext}
        onCourseClick={handleTrackedCourseClick}
        emptyActionLabel="עבור לקורסים שלי"
        onEmptyAction={() => navigate("/tracked-courses")}
      />
      )}

      {coursesLoading ? (
        <SkeletonSection />
      ) : (
      <CourseCarousel
        courses={allCourses}
        visibleCourses={visibleCourses}
        visibleCount={visibleCount}
        carouselIndex={courseCarouselIndex}
        onPrev={handleCourseCarouselPrev}
        onNext={handleCourseCarouselNext}
        onCourseClick={handleCourseClick}
      />
      )}
      {lecturersLoading ? (
        <SkeletonSection />
      ) : (
      <LecturerCarousel
        lecturers={lecturers}
        courses={allCourses}
        visibleLecturers={visibleLecturers}
        visibleCount={visibleCount}
        carouselIndex={lecturerCarouselIndex}
        onPrev={handleLecturerCarouselPrev}
        onNext={handleLecturerCarouselNext}
      />
      )}
      {isModalOpen && (
        <CourseDetailsModal
          course={selectedCourse}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedCourse(null);
          }}
        />
      )}
    </PageLayout>
  );
};

export default Dashboard;
