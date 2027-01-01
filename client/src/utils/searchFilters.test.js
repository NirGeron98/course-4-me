import {
  searchCourses,
  searchLecturers,
  EMPTY_COURSE_FILTERS,
  EMPTY_LECTURER_FILTERS,
} from "./searchFilters";

const courses = [
  { _id: "a", title: "Algebra", courseNumber: "10102", department: "Math, CS", credits: 5, averageRating: 3, ratingsCount: 9, lecturers: [{ _id: "l1", name: "Dana Levi" }] },
  { _id: "b", title: "Networks", courseNumber: "20200", department: "CS", credits: 3, averageRating: 4.5, ratingsCount: 2, description: "Uses algebra" },
  { _id: "c", title: "Databases", courseNumber: "30300", department: "CS", credits: 3, averageRating: null, ratingsCount: 0 },
];
const ids = (list) => list.map((item) => item._id).join("");
const find = (filters, sort) =>
  ids(searchCourses(courses, { ...EMPTY_COURSE_FILTERS, ...filters }, sort));

test("no filters returns every course, best rated first and unrated last", () => {
  expect(find({})).toBe("bac");
  expect(find({}, "reviews")).toBe("abc");
  expect(find({}, "name")).toBe("acb");
});

test("the general search finds course numbers and lecturers", () => {
  expect(find({ searchTerm: "10102" })).toBe("a");
  expect(find({ searchTerm: "levi algebra" })).toBe("a");
  expect(find({ searchTerm: "missing" })).toBe("");
});

test("a title match ranks above a better rated description match", () => {
  expect(find({ searchTerm: "algebra" })).toBe("ab");
});

test("structured filters combine", () => {
  expect(find({ departments: ["Math"] })).toBe("a");
  expect(find({ credits: "3", hasReviews: true })).toBe("b");
  expect(find({ minRating: "4" })).toBe("b");
  expect(find({ lecturer: "l1" })).toBe("a");
});

test("lecturer departments match in both the old and the new format", () => {
  const lecturers = [
    { _id: "x", name: "Old", department: "CS" },
    { _id: "y", name: "New", departments: [{ name: "CS" }] },
    { _id: "z", name: "Other", departments: [{ name: "Math" }] },
  ];
  const filters = { ...EMPTY_LECTURER_FILTERS, departments: ["CS"] };
  expect(ids(searchLecturers(lecturers, filters, "name"))).toBe("yx");
});
