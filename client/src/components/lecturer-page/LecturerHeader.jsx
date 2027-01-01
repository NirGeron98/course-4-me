import React, { useMemo } from 'react';
import { Mail } from 'lucide-react';
import Banner, { BannerNoScore, BannerScore } from '../common/Banner';
import Initials from '../common/Initials';

// `actions` is rendered under the name (follow, review, share).
const LecturerHeader = ({ lecturer, reviews = [], actions }) => {
    // Calculate real-time statistics from reviews
    const stats = useMemo(() => {
        if (!reviews.length) {
            return null;
        }

        const total = reviews.length;
        const avgClarity = reviews.reduce((sum, r) => sum + (r.clarity || 0), 0) / total;
        const avgResponsiveness = reviews.reduce((sum, r) => sum + (r.responsiveness || 0), 0) / total;
        const avgAvailability = reviews.reduce((sum, r) => sum + (r.availability || 0), 0) / total;
        const avgOrganization = reviews.reduce((sum, r) => sum + (r.organization || 0), 0) / total;
        const avgKnowledge = reviews.reduce((sum, r) => sum + (r.knowledge || 0), 0) / total;

        const overallRating = (avgClarity + avgResponsiveness + avgAvailability + avgOrganization + avgKnowledge) / 5;

        return {
            total,
            overallRating: overallRating.toFixed(1)
        };
    }, [reviews]);

    // Use calculated stats from reviews if available, otherwise use lecturer data
    const displayRating = stats ? parseFloat(stats.overallRating) :
        (lecturer.averageRating ? parseFloat(lecturer.averageRating) : null);
    const reviewsCount = stats ? stats.total : (lecturer.ratingsCount || 0);

    const facts = [lecturer.department, lecturer.academicInstitution].filter(Boolean);

    return (
        <Banner tone="lecturer">
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
                <div className="flex min-w-0 flex-[1_1_28rem] flex-wrap items-center gap-x-7 gap-y-4 sm:flex-nowrap">
                    <Initials name={lecturer.name} size="lg" solid />
                    <div className="min-w-0 sm:flex-1">
                        <h1 className="break-words text-3xl font-extrabold leading-[1.1] sm:text-5xl">{lecturer.name}</h1>
                        <p className="mt-1.5 sm:text-lg">{facts.join(' · ')}</p>
                        {lecturer.email && (
                            <a
                                href={`mailto:${lecturer.email}`}
                                className="mt-1 inline-flex max-w-full items-center gap-1.5 rounded text-sm hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-lecturer sm:text-base"
                            >
                                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                                <span className="truncate" dir="ltr">{lecturer.email}</span>
                            </a>
                        )}
                        <div className="mt-5">{actions}</div>
                    </div>
                </div>

                {displayRating ? (
                    <BannerScore
                        rating={displayRating}
                        caption={`דירוג כללי, לפי ${reviewsCount} ביקורות`}
                        tone="lecturer"
                    />
                ) : (
                    <BannerNoScore caption="הביקורת הראשונה תקבע את הציון" />
                )}
            </div>
        </Banner>
    );
};

export default LecturerHeader;
