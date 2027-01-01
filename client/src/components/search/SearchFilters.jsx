import React, { useState } from 'react';
import { Search, ChevronDown, Hash, Mail } from 'lucide-react';
import AutocompleteInput from './AutocompleteInput';
import MultiSelectDepartments from '../common/MultiSelectDepartments';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';

const CREDITS = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6];
const RATINGS = [1, 2, 3, 4, 5];

const FieldLabel = ({ children }) => (
    <span className="mb-1.5 block text-sm font-medium text-slate-700">{children}</span>
);

const RatingSelect = ({ label, value, onChange }) => (
    <Select label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">הכול</option>
        {RATINGS.map((rating) => (
            <option key={rating} value={rating}>{rating}</option>
        ))}
    </Select>
);

const SearchFilters = ({
    searchType,
    filters,
    onFilterChange,
    onClearFilters,
    departments,
    institutions,
    lecturers
}) => {
    const [showAdvanced, setShowAdvanced] = useState(false);
    const isCourses = searchType === 'courses';
    // Course and lecturer filters keep their own field names.
    const fields = isCourses
        ? { min: 'minRating', max: 'maxRating', reviews: 'hasReviews' }
        : { min: 'minLecturerRating', max: 'maxLecturerRating', reviews: 'hasLecturerReviews' };

    return (
        <section aria-label="סינון" className="rounded-card-lg border border-slate-200 bg-surface-raised p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="lg:col-span-2">
                    <Input
                        type="search"
                        label="חיפוש כללי"
                        leftIcon={Search}
                        value={filters.searchTerm}
                        onChange={(e) => onFilterChange('searchTerm', e.target.value)}
                        placeholder={isCourses ? 'שם קורס, מספר או מרצה...' : 'שם מרצה או מחלקה...'}
                    />
                </div>

                <div className={institutions.length > 1 ? '' : 'lg:col-span-2'}>
                    <FieldLabel>מחלקות</FieldLabel>
                    <MultiSelectDepartments
                        departments={departments}
                        selectedDepartments={filters.departments || []}
                        onChange={(selected) => onFilterChange('departments', selected)}
                        placeholder="בחר מחלקות..."
                    />
                </div>

                {/* Academic institution: only useful when there is more than one */}
                {institutions.length > 1 && (
                    <Select
                        label="מוסד אקדמי"
                        value={filters.academicInstitution}
                        onChange={(e) => onFilterChange('academicInstitution', e.target.value)}
                    >
                        <option value="">כל המוסדות</option>
                        {institutions.map((inst) => (
                            <option key={inst} value={inst}>{inst}</option>
                        ))}
                    </Select>
                )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    aria-expanded={showAdvanced}
                    className="flex min-h-[44px] items-center gap-1.5 rounded-button font-semibold text-brand hover:text-brand-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                    פילטרים מתקדמים
                    <ChevronDown
                        className={`h-4 w-4 transition-transform duration-ui ${showAdvanced ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                    />
                </button>
                <Button variant="ghost" size="sm" onClick={onClearFilters}>
                    נקה הכול
                </Button>
            </div>

            {showAdvanced && (
                <div className="mt-3 grid grid-cols-1 items-end gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                    {isCourses ? (
                        <>
                            <Input
                                label="מספר קורס"
                                leftIcon={Hash}
                                value={filters.courseNumber}
                                onChange={(e) => onFilterChange('courseNumber', e.target.value)}
                                placeholder="לדוגמה: 12345"
                            />
                            <Select
                                label="נקודות זכות"
                                value={filters.credits}
                                onChange={(e) => onFilterChange('credits', e.target.value)}
                            >
                                <option value="">כל הנקודות</option>
                                {CREDITS.map((credits) => (
                                    <option key={credits} value={credits}>{credits} נק"ז</option>
                                ))}
                            </Select>
                            <div>
                                <FieldLabel>מרצה</FieldLabel>
                                <AutocompleteInput
                                    options={lecturers.map((lecturer) => ({ id: lecturer._id, name: lecturer.name }))}
                                    value={filters.lecturer}
                                    onChange={(value) => onFilterChange('lecturer', value)}
                                    placeholder="חפש מרצה..."
                                    displayKey="name"
                                    valueKey="id"
                                />
                            </div>
                        </>
                    ) : (
                        <Input
                            type="email"
                            label="אימייל מרצה"
                            leftIcon={Mail}
                            value={filters.lecturerEmail}
                            onChange={(e) => onFilterChange('lecturerEmail', e.target.value)}
                            placeholder="כתובת אימייל"
                        />
                    )}

                    <div className="grid grid-cols-2 gap-3">
                        <RatingSelect
                            label="דירוג מינימלי"
                            value={filters[fields.min]}
                            onChange={(value) => onFilterChange(fields.min, value)}
                        />
                        <RatingSelect
                            label="דירוג מקסימלי"
                            value={filters[fields.max]}
                            onChange={(value) => onFilterChange(fields.max, value)}
                        />
                    </div>

                    <label className="flex min-h-[48px] cursor-pointer items-center gap-3 font-medium text-slate-800 sm:min-h-[44px]">
                        <input
                            type="checkbox"
                            checked={filters[fields.reviews]}
                            onChange={(e) => onFilterChange(fields.reviews, e.target.checked)}
                            className="h-5 w-5 accent-brand"
                        />
                        רק עם ביקורות
                    </label>
                </div>
            )}
        </section>
    );
};

export default SearchFilters;
