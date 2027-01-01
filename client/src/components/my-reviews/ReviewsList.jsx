import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Pencil, Trash2 } from 'lucide-react';
import { getLecturerSlug } from '../../utils/slugUtils';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import RatingBadge from '../common/RatingBadge';

const COURSE_CRITERIA = [
    { key: 'interest', label: 'עניין' },
    { key: 'difficulty', label: 'קושי' },
    { key: 'workload', label: 'השקעה' },
    { key: 'teachingQuality', label: 'איכות הוראה' },
    { key: 'recommendation', label: 'המלצה' },
];
const LECTURER_CRITERIA = [
    { key: 'clarity', label: 'בהירות' },
    { key: 'responsiveness', label: 'התחשבות' },
    { key: 'availability', label: 'זמינות' },
    { key: 'organization', label: 'ארגון' },
    { key: 'knowledge', label: 'עומק הידע' },
];

const isLecturerReview = (review) => {
    if (LECTURER_CRITERIA.some(({ key }) => review[key] !== undefined)) return true;
    if (COURSE_CRITERIA.some(({ key }) => review[key] !== undefined)) return false;
    return review.reviewType === 'lecturer';
};

const average = (review, keys) => keys.reduce((sum, key) => sum + (review[key] ?? 0), 0) / keys.length;

const overallRating = (review, isLecturer) =>
    isLecturer
        ? review.overallRating ?? average(review, LECTURER_CRITERIA.map(({ key }) => key))
        : review.recommendation ??
          review.overallRating ??
          average(review, ['interest', 'difficulty', 'workload', 'teachingQuality']);

const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('he-IL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

const CourseLink = ({ course, className }) =>
    course?.courseNumber ? (
        <Link to={`/course/${course.courseNumber}`} className={`${className} hover:text-brand focus-visible:ring-brand`}>
            {course.title}
        </Link>
    ) : (
        <span className={className}>{course?.title || 'קורס לא ידוע'}</span>
    );

const LecturerLink = ({ lecturer, className }) =>
    lecturer?.name ? (
        <Link
            to={`/lecturer/${getLecturerSlug(lecturer)}`}
            className={`${className} hover:text-accent-lecturer focus-visible:ring-accent-lecturer`}
        >
            {lecturer.name}
        </Link>
    ) : (
        <span className={className}>מרצה לא ידוע</span>
    );

const TITLE_CLASS =
    'rounded text-xl font-bold leading-snug text-slate-900 hover:underline focus:outline-none focus-visible:ring-2';
const SECONDARY_CLASS = 'rounded text-slate-800 hover:underline focus:outline-none focus-visible:ring-2';

const ReviewsList = ({ reviews, onEditClick, onDeleteClick }) => {
    if (reviews.length === 0) {
        return (
            <EmptyState
                icon={MessageCircle}
                title="לא נמצאו ביקורות"
                description="נסה לשנות את הסינונים או לכתוב ביקורת ראשונה"
            />
        );
    }

    return (
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
            {reviews.map((review) => {
                const isLecturer = isLecturerReview(review);
                const criteria = (isLecturer ? LECTURER_CRITERIA : COURSE_CRITERIA).filter(
                    ({ key }) => key !== 'recommendation' || review.recommendation
                );

                return (
                    <article
                        key={review._id}
                        className="flex flex-col rounded-card-lg border border-slate-200 bg-surface-raised p-5"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p
                                    className={`mb-1 text-sm font-semibold ${
                                        isLecturer ? 'text-accent-lecturer' : 'text-brand'
                                    }`}
                                >
                                    {isLecturer ? 'דירוג מרצה' : 'דירוג קורס'}
                                </p>
                                <h3>
                                    {isLecturer ? (
                                        <LecturerLink lecturer={review.lecturer} className={TITLE_CLASS} />
                                    ) : (
                                        <CourseLink course={review.course} className={TITLE_CLASS} />
                                    )}
                                </h3>
                                <p className="mt-0.5 text-sm text-muted">
                                    {isLecturer ? 'קורס: ' : 'מרצה: '}
                                    {isLecturer ? (
                                        <CourseLink course={review.course} className={SECONDARY_CLASS} />
                                    ) : (
                                        <LecturerLink lecturer={review.lecturer} className={SECONDARY_CLASS} />
                                    )}
                                </p>
                            </div>
                            <RatingBadge rating={overallRating(review, isLecturer)} size="lg" />
                        </div>

                        {review.comment && (
                            <p className="mt-3 whitespace-pre-line break-words leading-relaxed text-slate-800">
                                {review.comment}
                            </p>
                        )}

                        <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                            {criteria.map(({ key, label }) => (
                                <div key={key} className="flex items-baseline gap-1.5">
                                    <dt className="text-muted">{label}</dt>
                                    <dd className="font-bold tabular-nums text-slate-900">{review[key] || 0}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-auto pt-4">
                            <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3">
                                <p className="text-sm text-muted">
                                    {formatDate(review.createdAt)}
                                    {review.isAnonymous && ' · אנונימי'}
                                </p>
                                <div className="flex gap-1">
                                    <Button variant="ghost" size="sm" leftIcon={Pencil} onClick={() => onEditClick(review)}>
                                        ערוך
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        leftIcon={Trash2}
                                        onClick={() => onDeleteClick(review)}
                                        className="!text-danger hover:!bg-danger-soft"
                                    >
                                        מחק
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
};

export default ReviewsList;
