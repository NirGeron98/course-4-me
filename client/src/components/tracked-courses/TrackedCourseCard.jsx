import React, { useState, useEffect } from 'react';
import { useCourseDataContext } from '../../contexts/CourseDataContext';
import TrackedEntityCard from '../common/TrackedEntityCard';

const TrackedCourseCard = ({ course, onRemove }) => {
    const [displayCourse, setDisplayCourse] = useState(course);
    const [recommendationRating, setRecommendationRating] = useState(null);
    const [reviewsCount, setReviewsCount] = useState(0);
    const { getCourseData, getRefreshTrigger, fetchCourseStats } = useCourseDataContext();
    const refreshTrigger = getRefreshTrigger(course._id);

    // Update display course when cached data changes
    useEffect(() => {
        const cachedData = getCourseData(course._id);
        if (cachedData) {
            setDisplayCourse(prev => ({
                ...prev,
                ...cachedData,
            }));

            if (cachedData.stats && cachedData.stats.avgRecommendation !== undefined) {
                setRecommendationRating(cachedData.stats.avgRecommendation);
                setReviewsCount(cachedData.stats.total || 0);
            } else {
                setRecommendationRating(cachedData.averageRating ? parseFloat(cachedData.averageRating) : null);
                setReviewsCount(cachedData.ratingsCount || 0);
            }
        }
    }, [course._id, getCourseData, refreshTrigger]);

    // Fetch stats if not available in cache
    useEffect(() => {
        const cachedData = getCourseData(course._id);
        const hasStats = cachedData && cachedData.stats && cachedData.stats.avgRecommendation !== undefined;

        if (!hasStats) {
            const token = localStorage.getItem('token');
            if (token) {
                fetchCourseStats(course._id, token);
            }
        }
    }, [course._id, getCourseData, fetchCourseStats]);

    const getLecturerName = (lecturers) => {
        if (!Array.isArray(lecturers) || lecturers.length === 0) return "מרצה לא מזוהה";
        const first = lecturers[0];
        if (typeof first === "object" && first.name) return first.name;
        return "מרצה לא מזוהה";
    };

    const eyebrow = [displayCourse.department, displayCourse.courseNumber, `${displayCourse.credits} נק"ז`]
        .filter(Boolean)
        .join(' · ');

    return (
        <TrackedEntityCard
            to={`/course/${displayCourse.courseNumber}`}
            accent="course"
            eyebrow={eyebrow}
            title={displayCourse.title}
            meta={<p className="mt-1 truncate text-sm text-muted">{getLecturerName(displayCourse.lecturers)}</p>}
            rating={reviewsCount > 0 ? recommendationRating : null}
            ratingsCount={reviewsCount}
            removeLabel="הסר מעקב"
            onRemove={() => onRemove(displayCourse._id)}
            footerNote={displayCourse.academicInstitution || 'מכללת אפקה'}
        >
            {displayCourse.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-700">{displayCourse.description}</p>
            )}
        </TrackedEntityCard>
    );
};

export default TrackedCourseCard;
