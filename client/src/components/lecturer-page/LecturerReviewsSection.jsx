import React, { useState } from 'react';
import { MessageCircle, Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { apiFetch } from '../../hooks/useApi';
import ExistingReviewModal from '../common/ExistingReviewModal';
import DeleteConfirmationModal from '../common/DeleteConfirmationModal';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';
import ReviewCard, { getDisplayName } from '../common/ReviewCard';
import ReviewFilterBar from '../common/ReviewFilterBar';

const RATING_FIELDS = [
    { key: 'clarity', label: 'בהירות הוראה' },
    { key: 'responsiveness', label: 'התחשבות' },
    { key: 'availability', label: 'זמינות' },
    { key: 'organization', label: 'ארגון השיעור' },
    { key: 'knowledge', label: 'עומק הידע' },
];

const LecturerReviewsSection = ({
    reviews,
    courses,
    filterCourse,
    setFilterCourse,
    sortBy,
    setSortBy,
    filteredReviews,
    reviewsLoading,
    onWriteReview,
    onEditReview,
    user,
    lecturerId,
    onReviewDeleted
}) => {
    const [showExistingReviewModal, setShowExistingReviewModal] = useState(false);
    const [userExistingReview, setUserExistingReview] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [reviewToDelete, setReviewToDelete] = useState(null);

    const isAdmin = user?.user?.role === 'admin';

    const checkForExistingReview = () => {
        if (!user?.user) return null;

        return reviews.find(review =>
            review.user && review.user._id === user.user._id
        );
    };

    const handleWriteReviewClick = () => {
        if (!user) {
            toast.error('יש להתחבר כדי לכתוב ביקורת');
            return;
        }

        const existingReview = checkForExistingReview();

        if (existingReview) {
            setUserExistingReview(existingReview);
            setShowExistingReviewModal(true);
        } else {
            onWriteReview();
        }
    };

    const handleEditExistingReview = () => {
        setShowExistingReviewModal(false);
        onEditReview(userExistingReview);
    };

    const handleCancelExistingReview = () => {
        setShowExistingReviewModal(false);
        setUserExistingReview(null);
    };

    const handleDeleteClick = (review) => {
        setReviewToDelete(review);
        setShowDeleteModal(true);
    };

    const handleConfirmDelete = async () => {
        if (!reviewToDelete) return;

        try {
            await apiFetch(`/api/lecturer-reviews/${reviewToDelete._id}`, {
                method: 'DELETE',
                token: user.token,
            });

            toast.success('הביקורת נמחקה בהצלחה');

            if (onReviewDeleted) {
                onReviewDeleted(reviewToDelete._id);
            } else {
                window.location.reload(); // fallback
            }

            setShowDeleteModal(false);
            setReviewToDelete(null);
        } catch (error) {
            toast.error(error.message || 'שגיאה במחיקת הביקורת');
        }
    };

    const handleCancelDelete = () => {
        setShowDeleteModal(false);
        setReviewToDelete(null);
    };

    const canEditReview = (review) => {
        return review.user && user?.user && review.user._id === user.user._id;
    };

    const canDeleteReview = (review) => {
        return isAdmin || canEditReview(review);
    };

    if (reviewsLoading) {
        return (
            <div className="bg-surface-raised rounded-card-lg shadow-card p-6">
                <div className="text-center py-8">
                    <Loader2 className="w-8 h-8 text-accent-lecturer animate-spin mx-auto mb-4" />
                    <p className="text-muted">טוען ביקורות...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <section dir="rtl">
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                    <h2 className="flex flex-wrap items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
                        ביקורות סטודנטים ({reviews.length})
                    </h2>

                    {user && reviews.length > 0 && (
                        <Button variant="lecturer" leftIcon={Plus} onClick={handleWriteReviewClick}>
                            כתוב ביקורת
                        </Button>
                    )}
                </div>

                {/* Filters and Sort */}
                {reviews.length > 0 && (
                    <ReviewFilterBar
                        filterValue={filterCourse}
                        onFilterChange={setFilterCourse}
                        filterAriaLabel="סינון לפי קורס"
                        filterOptions={[
                            { value: 'all', label: 'כל הקורסים' },
                            ...courses.map((course) => ({
                                value: course._id,
                                label: `${course.title} (${course.courseNumber})`,
                            })),
                        ]}
                        sortValue={sortBy}
                        onSortChange={setSortBy}
                        sortOptions={[
                            { value: 'newest', label: 'הכי חדש' },
                            { value: 'oldest', label: 'הכי ישן' },
                            { value: 'highest', label: 'ציון גבוה' },
                            { value: 'lowest', label: 'ציון נמוך' },
                        ]}
                    />
                )}

                {/* Reviews List */}
                {filteredReviews.length === 0 ? (
                    <EmptyState
                        icon={MessageCircle}
                        title={filterCourse !== 'all' ? 'אין ביקורות לקורס זה' : 'אין ביקורות עדיין'}
                        description={
                            filterCourse !== 'all'
                                ? 'נסה לבחור קורס אחר'
                                : 'הביקורת הראשונה על המרצה תופיע כאן'
                        }
                        tone="lecturer"
                    />
                ) : (
                    <div className="space-y-3 sm:space-y-4">
                        {filteredReviews.map((review) => {
                            const overallRating = review.overallRating ||
                                ((review.clarity + review.responsiveness + review.availability + review.organization + review.knowledge) / 5);

                            return (
                                <ReviewCard
                                    key={review._id}
                                    review={review}
                                    accent="lecturer"
                                    contextLabel={review.course?.title || 'קורס לא ידוע'}
                                    overallRating={parseFloat(overallRating) || 0}
                                    ratings={RATING_FIELDS.map(({ key, label }) => ({
                                        label,
                                        value: review[key] || 0,
                                    }))}
                                    canEdit={canEditReview(review)}
                                    canDelete={canDeleteReview(review)}
                                    onEdit={() => onEditReview(review)}
                                    onDelete={() => handleDeleteClick(review)}
                                    deleteTitle={isAdmin && !canEditReview(review) ? 'מחק ביקורת (אדמין)' : 'מחק ביקורת'}
                                />
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Existing Review Modal */}
            {showExistingReviewModal && userExistingReview && (
                <ExistingReviewModal
                    existingReview={userExistingReview}
                    onEdit={handleEditExistingReview}
                    onCancel={handleCancelExistingReview}
                    reviewType="lecturer"
                />
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && reviewToDelete && (
                <DeleteConfirmationModal
                    isOpen={showDeleteModal}
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                    title="מחיקת ביקורת מרצה"
                    message={
                        isAdmin && !canEditReview(reviewToDelete)
                            ? `האם אתה בטוח שברצונך למחוק את הביקורת של ${getDisplayName(reviewToDelete)} על הקורס ${reviewToDelete.course?.title || 'לא ידוע'}? פעולה זו אינה ניתנת לביטול.`
                            : "האם אתה בטוח שברצונך למחוק את הביקורת? פעולה זו אינה ניתנת לביטול."
                    }
                />
            )}
        </>
    );
};

export default LecturerReviewsSection;
