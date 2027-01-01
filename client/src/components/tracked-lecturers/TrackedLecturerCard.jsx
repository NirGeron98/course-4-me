import React from 'react';
import { getLecturerSlug } from '../../utils/slugUtils';
import Initials from '../common/Initials';
import TrackedEntityCard from '../common/TrackedEntityCard';

const TrackedLecturerCard = ({ lecturer, onRemove }) => (
    <TrackedEntityCard
        to={`/lecturer/${getLecturerSlug(lecturer)}`}
        accent="lecturer"
        leading={<Initials name={lecturer.name} />}
        title={lecturer.name}
        meta={
            <>
                <p className="truncate text-sm text-muted">{lecturer.department}</p>
                {lecturer.email && (
                    <p className="truncate text-right text-sm text-muted" dir="ltr">{lecturer.email}</p>
                )}
            </>
        }
        rating={lecturer.ratingsCount > 0 ? lecturer.averageRating : null}
        ratingsCount={lecturer.ratingsCount}
        removeLabel="הסר מרשימה"
        onRemove={() => onRemove(lecturer._id)}
        footerNote={lecturer.academicInstitution || 'מכללת אפקה'}
    />
);

export default TrackedLecturerCard;
