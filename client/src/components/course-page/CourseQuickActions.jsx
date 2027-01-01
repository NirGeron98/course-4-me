import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus, Check, Scale, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import ExistingReviewModal from '../common/ExistingReviewModal';
import Button from '../common/Button';
import { comparisonPath } from '../../utils/courseComparison';

const CourseQuickActions = ({ onShowReviewForm, courseId, courseNumber, reviews, user, onDataChanged }) => {
    const [isFollowing, setIsFollowing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [showExistingReviewModal, setShowExistingReviewModal] = useState(false);
    const [userExistingReview, setUserExistingReview] = useState(null);

    useEffect(() => {
        const checkFollowStatus = async () => {
            if (!user?.token || !courseId) return;

            try {
                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-courses`, {
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (response.ok) {
                    const trackedCourses = await response.json();
                    setIsFollowing(trackedCourses.some(tracked => tracked.course?._id === courseId));
                }
            } catch (error) {
                console.error('Error checking follow status:', error);
            }
        };

        checkFollowStatus();
    }, [courseId, user?.token]);

    // Check for existing review when user wants to write a new one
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
            onShowReviewForm();
        }
    };

    const handleEditExistingReview = () => {
        setShowExistingReviewModal(false);
        // Signal parent that we want to edit this review
        onShowReviewForm(userExistingReview);
    };

    const handleCancelExistingReview = () => {
        setShowExistingReviewModal(false);
        setUserExistingReview(null);
    };

    const handleFollowToggle = async () => {
        if (!user?.token) {
            toast.error('יש להתחבר כדי להוסיף קורסים למעקב');
            return;
        }
    
        setIsLoading(true);
        try {
            let response;
    
            if (isFollowing) {
                response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-courses/${courseId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                    },
                });
            } else {
                // Add to tracking
                response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-courses`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ courseId }),
                });
            }
    
            if (response.ok) {
                setIsFollowing(!isFollowing);
                toast.success(isFollowing ? 'הקורס הוסר מהמעקב' : 'הקורס נוסף למעקב');
                // Call callback to refresh parent data if provided
                if (onDataChanged) {
                    onDataChanged();
                }

                // Notify other tabs/components about tracked course change
                const eventType = isFollowing ? 'trackedCourseRemoved' : 'trackedCourseAdded';
                const trackingEvent = new CustomEvent(eventType, {
                    detail: { courseId, timestamp: Date.now() }
                });
                window.dispatchEvent(trackingEvent);

                // Update localStorage for cross-tab synchronization
                localStorage.setItem('trackedCourseChanged', JSON.stringify({
                    courseId,
                    action: isFollowing ? 'removed' : 'added',
                    timestamp: Date.now()
                }));

                // Clear dashboard cache so it refreshes on next visit
                const dashboardCache = window.localStorage.getItem('dashboard_tracked_courses');
                if (dashboardCache) {
                    window.localStorage.removeItem('dashboard_tracked_courses');
                    window.localStorage.removeItem('dashboard_tracked_courses_timestamp');
                }
                
                // Refresh dashboard data if the global function is available
                if (window.refreshDashboardData) {
                    window.refreshDashboardData();
                }
            } else {
                const error = await response.json();
                console.error('Follow error:', error);
                toast.error(error.message || 'שגיאה בעדכון המעקב');
            }
        } catch (error) {
            console.error('Error toggling follow:', error);
            toast.error('שגיאה בעדכון המעקב');
        } finally {
            setIsLoading(false);
        }
    };
    

    const handleShare = async () => {
        const currentUrl = window.location.href;
        try {
            await navigator.clipboard.writeText(currentUrl);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 3000);
        } catch (error) {
            const textArea = document.createElement('textarea');
            textArea.value = currentUrl;
            textArea.style.position = 'fixed';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 3000);
        }
    };

    return (
        <>
            <div className="flex flex-wrap gap-2.5">
                <Button variant="banner" size="lg" leftIcon={Plus} onClick={handleWriteReviewClick}>
                    כתוב ביקורת
                </Button>
                <Button
                    variant="bannerGhost"
                    size="lg"
                    leftIcon={isFollowing ? Check : Heart}
                    loading={isLoading}
                    onClick={handleFollowToggle}
                    aria-label={isFollowing ? 'במעקב, לחיצה תסיר מהמעקב' : undefined}
                >
                    {isFollowing ? 'במעקב' : 'הוסף למעקב'}
                </Button>
                <Button as={Link} to={comparisonPath([courseNumber])} variant="bannerGhost" size="lg" leftIcon={Scale}>
                    השווה
                </Button>
                <Button variant="bannerGhost" size="lg" leftIcon={copySuccess ? Check : Share2} onClick={handleShare}>
                    {copySuccess ? 'הקישור הועתק' : 'שתף'}
                </Button>
            </div>

            <p role="status" className="text-sm font-medium">
                {copySuccess && (
                    <span className="mt-3 block">
                        חברים שיקבלו את הקישור יצטרכו להתחבר למערכת כדי לצפות בפרטים
                    </span>
                )}
            </p>

            {/* Existing Review Modal */}
            {showExistingReviewModal && userExistingReview && (
                <ExistingReviewModal
                    onEdit={handleEditExistingReview}
                    onCancel={handleCancelExistingReview}
                    existingReview={userExistingReview}
                    reviewType="course"
                />
            )}
        </>
    );
};

export default CourseQuickActions;