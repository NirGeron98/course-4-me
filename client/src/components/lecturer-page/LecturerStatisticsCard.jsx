import React from 'react';
import CriteriaMeters from '../common/CriteriaMeters';

const LecturerStatisticsCard = ({ stats }) => (
    <CriteriaMeters
        id="lecturer-stats-heading"
        tone="lecturer"
        emptyNote="יתמלא עם הביקורת הראשונה"
        items={[
            { label: 'בהירות הוראה', value: stats?.avgClarity },
            { label: 'התחשבות', value: stats?.avgResponsiveness },
            { label: 'זמינות', value: stats?.avgAvailability },
            { label: 'ארגון השיעור', value: stats?.avgOrganization },
            { label: 'עומק הידע', value: stats?.avgKnowledge },
        ]}
    />
);

export default LecturerStatisticsCard;
