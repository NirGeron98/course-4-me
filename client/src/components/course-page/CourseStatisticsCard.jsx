import React from 'react';
import Card from '../common/Card';
import CriteriaMeters from '../common/CriteriaMeters';

const CourseStatisticsCard = ({ stats }) => {
    const hasStats = stats && stats.total > 0;

    return (
        <section aria-labelledby="course-stats-heading">
            <h2 id="course-stats-heading" className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
                איך הסטודנטים דירגו
            </h2>
            <Card padding="lg">
                {hasStats ? (
                    <CriteriaMeters
                        items={[
                            { label: 'עניין', value: stats.avgInterest },
                            { label: 'איכות הוראה', value: stats.avgTeachingQuality },
                            { label: 'המלצה', value: stats.avgRecommendation },
                            { label: 'קושי', value: stats.avgDifficulty },
                            { label: 'השקעה', value: stats.avgWorkload },
                        ]}
                    />
                ) : (
                    <p className="text-muted">אין מספיק ביקורות להצגת סטטיסטיקות</p>
                )}
            </Card>
        </section>
    );
};

export default CourseStatisticsCard;
