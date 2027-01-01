import React from 'react';
import { Pencil } from 'lucide-react';
import Button from './Button';
import Modal from './Modal';
import RatingBadge from './RatingBadge';

const ExistingReviewModal = ({ onEdit, onCancel, existingReview, reviewType = 'lecturer' }) => {
    
    // Auto-detect review type if not explicitly set or if data doesn't match
    const detectReviewType = () => {
        if (existingReview.interest !== undefined || existingReview.difficulty !== undefined || existingReview.workload !== undefined) {
            return 'course';
        } else if (existingReview.clarity !== undefined || existingReview.responsiveness !== undefined || existingReview.availability !== undefined) {
            return 'lecturer';
        }
        return reviewType; // fallback to provided type
    };
    
    const actualReviewType = detectReviewType();
    
    // Define criteria based on review type
    const getCriteria = () => {
        if (actualReviewType === 'course') {
            return [
                { key: 'interest', label: 'עניין' },
                { key: 'difficulty', label: 'קושי' },
                { key: 'workload', label: 'השקעה' },
                { key: 'teachingQuality', label: 'איכות הוראה' },
                { key: 'recommendation', label: 'המלצה' }
            ];
        } else {
            return [
                { key: 'clarity', label: 'בהירות' },
                { key: 'responsiveness', label: 'התחשבות' },
                { key: 'availability', label: 'זמינות' },
                { key: 'organization', label: 'ארגון' },
                { key: 'knowledge', label: 'עומק הידע' }
            ];
        }
    };

    const criteria = getCriteria();
    
    // Calculate overall rating based on review type
    const calculateOverallRating = () => {
        if (existingReview.overallRating) {
            return existingReview.overallRating;
        }
        
        // Course reviews show their recommendation, like every other review card.
        if (actualReviewType === 'course') {
            return existingReview.recommendation || 0;
        } else {
            // For lecturer reviews
            const sum = criteria.reduce((total, criterion) => {
                return total + (existingReview[criterion.key] || 0);
            }, 0);
            return (sum / criteria.length).toFixed(1);
        }
    };

    const overallRating = calculateOverallRating();

    const getTitle = () => {
        if (actualReviewType === 'course') {
            return 'כבר כתבת ביקורת על הקורס הזה';
        } else {
            return 'כבר כתבת ביקורת על המרצה הזה';
        }
    };

    const getDescription = () => {
        if (actualReviewType === 'course') {
            return 'נמצאה ביקורת קיימת שלך על הקורס הזה. האם תרצה לערוך אותה?';
        } else {
            return 'נמצאה ביקורת קיימת שלך על המרצה בקורס זה. האם תרצה לערוך אותה?';
        }
    };

    return (
        <Modal isOpen onClose={onCancel} title={getTitle()} description={getDescription()} size="lg">
            <div className="rounded-card bg-surface-sunken p-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-muted">
                        נכתבה ב-{new Date(existingReview.createdAt).toLocaleDateString('he-IL')}
                    </span>
                    <RatingBadge rating={parseFloat(overallRating)} />
                </div>
                {existingReview.comment && (
                    <p className="mt-3 line-clamp-4 break-words leading-relaxed text-slate-800">{existingReview.comment}</p>
                )}
                <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                    {criteria.map(({ key, label }) => (
                        <div key={key} className="flex items-baseline gap-1.5">
                            <dt className="text-muted">{label}</dt>
                            <dd className="font-bold tabular-nums text-slate-900">{existingReview[key] || 0}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div className="mt-5 flex gap-3">
                <Button variant="secondary" size="lg" className="flex-1" onClick={onCancel}>
                    ביטול
                </Button>
                <Button
                    variant={actualReviewType === 'course' ? 'primary' : 'lecturer'}
                    size="lg"
                    className="flex-1"
                    leftIcon={Pencil}
                    onClick={onEdit}
                >
                    ערוך ביקורת
                </Button>
            </div>
        </Modal>
    );
};

export default ExistingReviewModal;
