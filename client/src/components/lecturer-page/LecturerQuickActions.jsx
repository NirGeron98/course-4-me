import React, { useState, useEffect } from 'react';
import { HeartHandshake, Plus, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';
import ExistingReviewModal from '../common/ExistingReviewModal';
import Button from '../common/Button'; 

const LecturerQuickActions = ({ onShowReviewForm, lecturerId, lecturerName, user, reviews, onEditReview }) => {
    const [isFollowing, setIsFollowing] = useState(false);
    const [followStatusLoading, setFollowStatusLoading] = useState(!!user?.token); // Start loading immediately if user is logged in
    const [isLoading, setIsLoading] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [showExistingReviewModal, setShowExistingReviewModal] = useState(false);
    const [userExistingReview, setUserExistingReview] = useState(null);

    useEffect(() => {
        const checkFollowStatus = async () => {
            if (!user?.token || !lecturerId) {
                setFollowStatusLoading(false);
                return;
            }

            try {
                setFollowStatusLoading(true);
                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-lecturers`, {
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (response.ok) {
                    const trackedLecturers = await response.json();
                    setIsFollowing(trackedLecturers.some(tracked => tracked.lecturer?._id === lecturerId));
                }
            } catch (error) {
                console.error('Error checking follow status:', error);
            } finally {
                setFollowStatusLoading(false);
            }
        };

        checkFollowStatus();
    }, [lecturerId, user?.token]);

    const checkForExistingReview = () => {
        if (!user?.user || !reviews) {
            return null;
        }
    
        const existingReview = reviews.find(review => 
            review.user && review.user._id === user.user._id
        );
        
        return existingReview;
    };

    const handleReviewClick = () => {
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
        onEditReview(userExistingReview);
    };

    const handleCancelExistingReview = () => {
        setShowExistingReviewModal(false);
        setUserExistingReview(null);
    };

    const handleFollowToggle = async () => {
        if (!user?.token) {
            toast.error('יש להתחבר כדי להוסיף מרצים למעקב');
            return;
        }
    
        setIsLoading(true);
        try {
            let response;
    
            if (isFollowing) {
                response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-lecturers/${lecturerId}`, {
                    method: 'DELETE',
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                    },
                });
            } else {
                response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/tracked-lecturers`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${user.token}`,
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ lecturerId }),
                });
            }
    
            if (response.ok) {
                setIsFollowing(!isFollowing);
                toast.success(isFollowing ? 'המרצה הוסר מהמעקב' : 'המרצה נוסף למעקב');
            } else {
                const error = await response.json();
                console.error('Follow toggle failed:', error);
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
            <div className="bg-white rounded-card-lg shadow-card p-3 sm:p-6" dir="rtl">
                <h3 className="sr-only sm:not-sr-only sm:!mb-4 text-xl font-bold text-gray-800">פעולות מהירות</h3>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-3">
                    {user && (
                        <>
                            {/* Follow/Unfollow Button */}
                            {followStatusLoading ? (
                                <Button variant="secondary" fullWidth size="lg" loading disabled>
                                    בודק סטטוס מעקב...
                                </Button>
                            ) : !isFollowing ? (
                                <Button
                                    onClick={handleFollowToggle}
                                    loading={isLoading}
                                    leftIcon={HeartHandshake}
                                    fullWidth
                                    size="lg"
                                >
                                    {isLoading ? 'מוסיף למעקב...' : 'הוסף למעקב'}
                                </Button>
                            ) : (
                                <Button
                                    variant="secondary"
                                    onClick={handleFollowToggle}
                                    loading={isLoading}
                                    leftIcon={Check}
                                    fullWidth
                                    size="lg"
                                >
                                    {isLoading ? 'מסיר מהמעקב...' : 'הסר מהמעקב'}
                                </Button>
                            )}

                            <Button
                                onClick={handleReviewClick}
                                leftIcon={Plus}
                                fullWidth
                                size="lg"
                            >
                                כתוב ביקורת
                            </Button>
                        </>
                    )}

                    <button 
                        onClick={handleShare}
                        className={`col-span-2 sm:col-span-1 w-full py-2 sm:py-3 rounded-card transition-all duration-ui flex items-center justify-center gap-2 ${
                            copySuccess 
                                ? 'bg-green-500 text-white' 
                                : 'bg-gray-500 hover:bg-gray-600 text-white'
                        }`}
                    >
                        {copySuccess ? (
                            <>
                                <Check className="w-5 h-5" />
                                הקישור הועתק בהצלחה!
                            </>
                        ) : (
                            <>
                                <Copy className="w-5 h-5" />
                                שתף עם חברים
                            </>
                        )}
                    </button>
                </div>

                {copySuccess && (
                    <div className="mt-3 p-3 bg-purple-50 rounded-card">
                        <p className="text-sm text-purple-700 text-center">
                            חברים שיקבלו את הקישור יצטרכו להתחבר למערכת כדי לצפות בפרטים
                        </p>
                    </div>
                )}
            </div>

            {/* Existing Review Modal */}
            {showExistingReviewModal && userExistingReview && (
                <ExistingReviewModal
                    existingReview={userExistingReview}
                    onEdit={handleEditExistingReview}
                    onCancel={handleCancelExistingReview}
                    reviewType="lecturer"
                />
            )}
        </>
    );
};

export default LecturerQuickActions;