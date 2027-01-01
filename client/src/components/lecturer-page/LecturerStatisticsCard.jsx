import React from 'react';
import Card from '../common/Card';
import CriteriaMeters from '../common/CriteriaMeters';

const LecturerStatisticsCard = ({ stats }) => (
    <section aria-labelledby="lecturer-stats-heading">
        <h2 id="lecturer-stats-heading" className="mb-3 text-xl font-bold text-slate-900 sm:mb-4 sm:text-2xl">
            איך הסטודנטים דירגו
        </h2>
        <Card padding="lg">
            {stats ? (
                <CriteriaMeters
                    tone="lecturer"
                    items={[
                        { label: 'בהירות הוראה', value: stats.avgClarity },
                        { label: 'התחשבות בסטודנטים', value: stats.avgResponsiveness },
                        { label: 'זמינות', value: stats.avgAvailability },
                        { label: 'ארגון השיעור', value: stats.avgOrganization },
                        { label: 'עומק הידע', value: stats.avgKnowledge },
                    ]}
                />
            ) : (
                <p className="text-muted">אין מספיק ביקורות להצגת סטטיסטיקות</p>
            )}
        </Card>
    </section>
);

export default LecturerStatisticsCard;
