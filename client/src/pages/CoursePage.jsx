import { useCourseDataWithSync } from '../hooks/useCourseDataWithSync';
import { useReviewsWithSync } from '../hooks/useReviewsWithSync';
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BookOpen, AlertCircle } from 'lucide-react';
import CourseDescription from '../components/course-page/CourseDescription';
import CourseHeader from '../components/course-page/CourseHeader';
import QuickActions from '../components/course-page/CourseQuickActions';
import CourseReviewFormModal from '../components/course-page/CourseReviewFormModal';
import CourseReviewsSection from '../components/course-page/CourseReviewsSection';
import CourseStatisticsCard from '../components/course-page/CourseStatisticsCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import PageLayout from '../components/common/PageLayout';

const CoursePage = ({ user }) => {
    const { courseNumber } = useParams();
    const navigate = useNavigate();
    const { course, loading, error, refetch: refetchCourse } = useCourseDataWithSync(courseNumber, user?.token, 'courseNumber');
    const {
        showReviewForm,
        setShowReviewForm,
        stats: reviewStats,
        reviews,
        reviewsLoading,
        refetchReviews
    } = useReviewsWithSync(course?._id || null, user?.token);



    const [editingReview, setEditingReview] = useState(null);

    // Function to refresh all data after review operations
    const refreshAllData = async () => {
        try {
            // Refresh both course data and reviews data
            await Promise.all([
                refetchCourse(),
                refetchReviews()
            ]);
        } catch (error) {
            console.error('Error refreshing data:', error);
        }
    };

    const handleShowReviewForm = (existingReview = null) => {
        if (existingReview) {
            setEditingReview(existingReview);
        } else {
            setEditingReview(null);
        }
        setShowReviewForm(true);
    };

    const handleCloseReviewForm = () => {
        setShowReviewForm(false);
        setEditingReview(null);
    };

    const handleReviewSubmitted = async (reviewData) => {
        try {
            // Refresh all data to ensure everything is up to date
            await refreshAllData();
            handleCloseReviewForm();
        } catch (error) {
            console.error('Error after review submission:', error);
            // Still close the form even if refresh fails
            handleCloseReviewForm();
        }
    };

    // Keep the page on screen while a refresh after a review runs.
    const isOtherCourse = String(course?.courseNumber) !== courseNumber;
    if ((loading && isOtherCourse) || (reviewsLoading && !error)) {
        return <LoadingSpinner message="טוען מידע על הקורס..." />;
    }


    if (error) {
        return (
            <div className="min-h-screen bg-surface flex items-center justify-center p-4">
                <div className="text-center">
                    <AlertCircle className="h-12 w-12 text-danger mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">שגיאה בטעינת הקורס</h1>
                    <p className="text-slate-600 mb-6">{error}</p>
                    <Button onClick={() => navigate(-1)}>
                        חזור אחורה
                    </Button>
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen bg-surface flex items-center justify-center p-4">
                <div className="text-center">
                    <BookOpen className="h-12 w-12 text-danger mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">קורס לא נמצא</h1>
                    <p className="text-slate-600 mb-6">הקורס שחיפשת לא קיים במערכת</p>
                    <Button onClick={() => navigate('/')}>
                        חזור לדף הבית
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <PageLayout
            header={
                <CourseHeader
                    course={course}
                    stats={reviewStats}
                    actions={
                        <QuickActions
                            onShowReviewForm={handleShowReviewForm}
                            courseId={course._id}
                            courseNumber={course.courseNumber}
                            reviews={reviews}
                            user={user}
                            onDataChanged={refreshAllData}
                        />
                    }
                />
            }
        >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
                <CourseStatisticsCard stats={reviewStats} />
                <div className="min-w-0 space-y-8">
                    <CourseDescription course={course} />
                    <CourseReviewsSection
                        courseId={course._id}
                        reviews={reviews}
                        lecturers={course.lecturers || []}
                        courseTitle={course.title}
                        user={user}
                        onReviewsChanged={refreshAllData}
                    />
                </div>
            </div>

            {showReviewForm && (
                <CourseReviewFormModal
                    courseId={course._id}
                    courseTitle={course.title}
                    user={user}
                    existingReview={editingReview}
                    onClose={handleCloseReviewForm}
                    onReviewSubmitted={handleReviewSubmitted}
                />
            )}
        </PageLayout>
    );
};

export default CoursePage;
