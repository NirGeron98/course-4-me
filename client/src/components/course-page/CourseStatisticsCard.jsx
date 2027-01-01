import React from 'react';
import CriteriaMeters from '../common/CriteriaMeters';

const CourseStatisticsCard = ({ stats }) => {
    const values = stats?.total > 0 ? stats : {};

    return (
        <CriteriaMeters
            id="course-stats-heading"
            emptyNote="יתמלא עם הביקורת הראשונה"
            items={[
                { label: 'עניין', value: values.avgInterest },
                { label: 'איכות הוראה', value: values.avgTeachingQuality },
                { label: 'המלצה', value: values.avgRecommendation },
                { label: 'קושי', value: values.avgDifficulty },
                { label: 'השקעה', value: values.avgWorkload },
            ]}
        />
    );
};

export default CourseStatisticsCard;
