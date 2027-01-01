import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, AlertCircle } from 'lucide-react';
import LecturerReviewFormModal from '../components/lecturer-page/LecturerReviewFormModal';
import LecturerHeader from '../components/lecturer-page/LecturerHeader';
import LecturerReviewsSection from '../components/lecturer-page/LecturerReviewsSection';
import LecturerStatisticsCard from '../components/lecturer-page/LecturerStatisticsCard';
import LecturerCourses from '../components/lecturer-page/LecturerCourses';
import LecturerQuickActions from '../components/lecturer-page/LecturerQuickActions';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import PageLayout from '../components/common/PageLayout';

const LecturerPage = ({ user }) => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [lecturer, setLecturer] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lecturerLoading, setLecturerLoading] = useState(true);
    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [coursesLoading, setCoursesLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [editingReview, setEditingReview] = useState(null);
    const [filterCourse, setFilterCourse] = useState('all');
    const [sortBy, setSortBy] = useState('newest');

    // Set page title
    useEffect(() => {
        if (lecturer) {
            document.title = `${lecturer.name} - Course4Me`;
        } else {
            document.title = 'מרצה - Course4Me';
        }
        
        // Cleanup function to reset title when component unmounts
        return () => {
            document.title = 'Course4Me';
        };
    }, [lecturer]);

    // Check if all components are ready
    useEffect(() => {
        const allDataLoaded = !lecturerLoading && !reviewsLoading && !coursesLoading;
        setLoading(!allDataLoaded);
    }, [lecturerLoading, reviewsLoading, coursesLoading]);

    const refreshLecturerRating = async () => {
        try {
            if (!lecturer?._id) return;
            
            const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/lecturers/${lecturer._id}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...(user?.token && { 'Authorization': `Bearer ${user.token}` })
                }
            });

            if (response.ok) {
                const updatedLecturer = await response.json();
                setLecturer(updatedLecturer);
            }
        } catch (error) {
            console.error('Error refreshing lecturer rating:', error);
        }
    };

    const handleReviewDeleted = async (reviewId) => {
        setReviews(prev => prev.filter(r => r._id !== reviewId));
        await refreshLecturerRating();
    };

    // Fetch lecturer data by slug
    useEffect(() => {
        const fetchLecturer = async () => {
            try {
                setLecturerLoading(true);
                setError(null);

                const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/lecturers/by-slug/${slug}`, {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(user?.token && { 'Authorization': `Bearer ${user.token}` })
                    }
                });

                if (!response.ok) {
                    if (response.status === 404) {
                        throw new Error('מרצה לא נמצא');
                    }
                    throw new Error('שגיאה בטעינת המרצה');
                }

                const lecturerData = await response.json();
                setLecturer(lecturerData);
            } catch (err) {
                console.error('Error fetching lecturer:', err);
                setError(err.message);
            } finally {
                setLecturerLoading(false);
            }
        };

        if (slug) {
            fetchLecturer();
        }
    }, [slug, user?.token]);

    // Fetch reviews data
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                setReviewsLoading(true);

                if (!lecturer?._id) {
                    setReviewsLoading(false);
                    return;
                }

                const reviewsUrl = `${process.env.REACT_APP_API_BASE_URL}/api/lecturer-reviews/lecturer/${lecturer._id}`;

                const reviewsResponse = await fetch(reviewsUrl, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        ...(user?.token && { 'Authorization': `Bearer ${user.token}` })
                    }
                });

                if (reviewsResponse.ok) {
                    const reviewsData = await reviewsResponse.json();
                    setReviews(reviewsData);
                } else {
                    const responseText = await reviewsResponse.text();
                    console.error('❌ Reviews API failed:');
                    console.error('Status:', reviewsResponse.status);
                    console.error('Response:', responseText);

                    try {
                        const errorData = JSON.parse(responseText);
                        console.error('Error data:', errorData);
                    } catch (e) {
                        console.error('Could not parse error response as JSON');
                    }

                    setReviews([]);
                }
            } catch (err) {
                console.error('=== Error in fetchReviews ===');
                console.error('Error type:', err.constructor.name);
                console.error('Error message:', err.message);
                console.error('Error stack:', err.stack);
                setReviews([]);
            } finally {
                setReviewsLoading(false);
            }
        };

        if (lecturer?._id) {
            fetchReviews();
        }
    }, [lecturer?._id, user?.token]);

    // Fetch courses data
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setCoursesLoading(true);

                if (user?.token) {
                    const coursesResponse = await fetch(
                        `${process.env.REACT_APP_API_BASE_URL}/api/courses/by-lecturer/${lecturer._id}`,
                        {
                            method: 'GET',
                            headers: {
                                'Authorization': `Bearer ${user.token}`,
                                'Content-Type': 'application/json',
                            }
                        }
                    );

                    if (coursesResponse.ok) {
                        setCourses(await coursesResponse.json());
                    } else {
                        console.warn('Could not fetch courses - user may not be authenticated');
                        setCourses([]);
                    }
                } else {
                    setCourses([]);
                }
            } catch (err) {
                console.error('=== Error in fetchCourses ===');
                console.error('Error type:', err.constructor.name);
                console.error('Error message:', err.message);
                console.error('Error stack:', err.stack);
                setCourses([]);
            } finally {
                setCoursesLoading(false);
            }
        };

        if (lecturer?._id) {
            fetchCourses();
        }
    }, [lecturer?._id, user?.token]);

    const calculateStats = () => {
        if (!reviews.length) {
            return null;
        }

        const filteredReviews = getFilteredReviews();
        const total = filteredReviews.length;

        if (total === 0) {
            return null;
        }

        const avgClarity = filteredReviews.reduce((sum, r) => sum + r.clarity, 0) / total;
        const avgResponsiveness = filteredReviews.reduce((sum, r) => sum + r.responsiveness, 0) / total;
        const avgAvailability = filteredReviews.reduce((sum, r) => sum + r.availability, 0) / total;
        const avgOrganization = filteredReviews.reduce((sum, r) => sum + r.organization, 0) / total;
        const avgKnowledge = filteredReviews.reduce((sum, r) => sum + r.knowledge, 0) / total;

        const stats = {
            total,
            avgClarity: avgClarity.toFixed(1),
            avgResponsiveness: avgResponsiveness.toFixed(1),
            avgAvailability: avgAvailability.toFixed(1),
            avgOrganization: avgOrganization.toFixed(1),
            avgKnowledge: avgKnowledge.toFixed(1),
            overallRating: ((avgClarity + avgResponsiveness + avgAvailability + avgOrganization + avgKnowledge) / 5).toFixed(1)
        };

        return stats;
    };

    const getFilteredReviews = () => {
        let filtered = [...reviews];

        if (filterCourse !== 'all') {
            filtered = filtered.filter(review => review.course?._id === filterCourse);
        }

        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'newest':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                case 'oldest':
                    return new Date(a.createdAt) - new Date(b.createdAt);
                case 'highest':
                    const aRating = a.overallRating || ((a.clarity + a.responsiveness + a.availability + a.organization + a.knowledge) / 5);
                    const bRating = b.overallRating || ((b.clarity + b.responsiveness + b.availability + b.organization + b.knowledge) / 5);
                    return bRating - aRating;
                case 'lowest':
                    const aRating2 = a.overallRating || ((a.clarity + a.responsiveness + a.availability + a.organization + a.knowledge) / 5);
                    const bRating2 = b.overallRating || ((b.clarity + b.responsiveness + b.availability + b.organization + b.knowledge) / 5);
                    return aRating2 - bRating2;
                default:
                    return 0;
            }
        });

        return filtered;
    };

    const handleReviewSubmitted = async (review) => {
        if (editingReview) {
            setReviews(prev => prev.map(r => r._id === review._id ? review : r));
            setEditingReview(null);
        } else {
            setReviews(prev => [review, ...prev]);
        }

        setShowReviewForm(false);
        await refreshLecturerRating();
    };

    const handleEditReview = (review) => {
        setEditingReview(review);
        setShowReviewForm(true);
    };

    // Show loading screen until all data is ready
    if (loading) {
        return <LoadingSpinner message="טוען מידע על המרצה" />;
    }

    if (error) {
        return (
            <div className="min-h-screen bg-surface flex items-center justify-center p-4">
                <div className="text-center">
                    <AlertCircle className="h-12 w-12 text-danger mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">שגיאה בטעינת המרצה</h1>
                    <p className="text-slate-600 mb-6">{error}</p>
                    <Button onClick={() => navigate(-1)}>
                        חזור אחורה
                    </Button>
                </div>
            </div>
        );
    }

    if (!lecturer) {
        return (
            <div className="min-h-screen bg-surface flex items-center justify-center p-4">
                <div className="text-center">
                    <User className="h-12 w-12 text-danger mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">מרצה לא נמצא</h1>
                    <p className="text-slate-600 mb-6">המרצה שחיפשת לא קיים במערכת</p>
                    <Button onClick={() => navigate('/')}>
                        חזור לדף הבית
                    </Button>
                </div>
            </div>
        );
    }

    const stats = calculateStats();
    const filteredReviews = getFilteredReviews();

    return (
        <PageLayout
            header={
                <LecturerHeader
                    lecturer={lecturer}
                    reviews={reviews}
                    actions={
                        <LecturerQuickActions
                            onShowReviewForm={() => setShowReviewForm(true)}
                            lecturerId={lecturer?._id}
                            lecturerName={lecturer?.name}
                            user={user}
                            reviews={reviews}
                            onEditReview={handleEditReview}
                        />
                    }
                />
            }
        >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
                <LecturerStatisticsCard stats={stats} />
                <div className="min-w-0 space-y-8">
                    <LecturerCourses courses={courses} />
                    <LecturerReviewsSection
                        reviews={reviews}
                        courses={courses}
                        filterCourse={filterCourse}
                        setFilterCourse={setFilterCourse}
                        sortBy={sortBy}
                        setSortBy={setSortBy}
                        filteredReviews={filteredReviews}
                        reviewsLoading={false}
                        onWriteReview={() => setShowReviewForm(true)}
                        onEditReview={handleEditReview}
                        user={user}
                        lecturerId={lecturer?._id}
                        onReviewDeleted={handleReviewDeleted}
                    />
                </div>
            </div>

            {showReviewForm && lecturer?._id && (
                <LecturerReviewFormModal
                    lecturerId={lecturer?._id}
                    lecturerName={lecturer?.name}
                    user={user}
                    existingReview={editingReview}
                    onClose={() => {
                        setShowReviewForm(false);
                        setEditingReview(null);
                    }}
                    onReviewSubmitted={handleReviewSubmitted}
                />
            )}
        </PageLayout>
    );
};

export default LecturerPage;
