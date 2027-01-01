import { getLecturerDepartments, splitDepartments } from "./lecturerUtils";

export const EMPTY_COURSE_FILTERS = {
  searchTerm: "",
  departments: [],
  academicInstitution: "",
  courseNumber: "",
  credits: "",
  minRating: "",
  maxRating: "",
  hasReviews: false,
  lecturer: "",
};

export const EMPTY_LECTURER_FILTERS = {
  searchTerm: "",
  departments: [],
  academicInstitution: "",
  lecturerEmail: "",
  minLecturerRating: "",
  maxLecturerRating: "",
  hasLecturerReviews: false,
};

const normalize = (text) => String(text ?? "").toLowerCase().trim();
const toWords = (term) => normalize(term).split(/\s+/).filter(Boolean);
const matchesAll = (words, text) => words.every((word) => text.includes(word));
const overlaps = (selected, own) =>
  !selected?.length || selected.some((name) => own.includes(name));
const inRange = (rating, min, max) => {
  const value = rating || 0;
  return value >= (parseFloat(min) || 0) && value <= (parseFloat(max) || 5);
};

// Highest rating first; items nobody rated yet come last.
export const byRating = (a, b) =>
  (b.averageRating || 0) - (a.averageRating || 0) ||
  (b.ratingsCount || 0) - (a.ratingsCount || 0);

const SORTS = {
  rating: byRating,
  reviews: (a, b) => (b.ratingsCount || 0) - (a.ratingsCount || 0),
  name: (a, b) =>
    (a.title || a.name || "").localeCompare(b.title || b.name || "", "he"),
};

// Items whose main field (title, number or name) matches the typed words come
// before items that only matched on a secondary field such as the description.
const rank = (items, words, mainText, sortBy) => {
  const compare = SORTS[sortBy] || SORTS.rating;
  const isMain = new Map(
    items.map((item) => [item, matchesAll(words, normalize(mainText(item)))])
  );
  return [...items].sort(
    (a, b) => isMain.get(b) - isMain.get(a) || compare(a, b)
  );
};

export const searchCourses = (courses, filters, sortBy) => {
  const words = toWords(filters.searchTerm);
  const mainText = (c) => `${c.title || ""} ${c.courseNumber || ""}`;

  const matches = courses.filter((course) => {
    const lecturers = course.lecturers || [];
    const text = normalize(
      [mainText(course), ...lecturers.map((l) => l?.name), course.description].join(" ")
    );
    return (
      matchesAll(words, text) &&
      overlaps(filters.departments, splitDepartments(course.department)) &&
      (!filters.academicInstitution ||
        course.academicInstitution === filters.academicInstitution) &&
      normalize(course.courseNumber).includes(normalize(filters.courseNumber)) &&
      (!filters.credits || String(course.credits) === filters.credits) &&
      (!filters.lecturer ||
        lecturers.some((l) => (l?._id || l) === filters.lecturer)) &&
      inRange(course.averageRating, filters.minRating, filters.maxRating) &&
      (!filters.hasReviews || course.ratingsCount > 0)
    );
  });
  return rank(matches, words, mainText, sortBy);
};

export const searchLecturers = (lecturers, filters, sortBy) => {
  const words = toWords(filters.searchTerm);

  const matches = lecturers.filter((lecturer) => {
    const departments = getLecturerDepartments(lecturer);
    const text = normalize([lecturer.name, ...departments].join(" "));
    return (
      matchesAll(words, text) &&
      overlaps(filters.departments, departments) &&
      (!filters.academicInstitution ||
        lecturer.academicInstitution === filters.academicInstitution) &&
      normalize(lecturer.email).includes(normalize(filters.lecturerEmail)) &&
      inRange(
        lecturer.averageRating,
        filters.minLecturerRating,
        filters.maxLecturerRating
      ) &&
      (!filters.hasLecturerReviews || lecturer.ratingsCount > 0)
    );
  });
  return rank(matches, words, (l) => l.name, sortBy);
};
