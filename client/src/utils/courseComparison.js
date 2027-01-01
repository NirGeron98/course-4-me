export const MAX_COMPARED_COURSES = 3;

// Every criterion is scored 1-5. `better` says which end suits a student.
export const COMPARISON_CRITERIA = [
  { key: "recommendation", label: "המלצה", better: "high" },
  { key: "interest", label: "עניין", better: "high" },
  { key: "teachingQuality", label: "איכות הוראה", better: "high" },
  { key: "difficulty", label: "קושי", better: "low" },
  { key: "workload", label: "השקעה", better: "low" },
];

// Course numbers in the address bar, so a comparison can be shared as a link.
export const parseCourseNumbers = (param) =>
  [...new Set((param || "").split(",").map((n) => n.trim()).filter(Boolean))].slice(
    0,
    MAX_COMPARED_COURSES
  );

export const comparisonPath = (courseNumbers) =>
  `/compare?courses=${courseNumbers.map(encodeURIComponent).join(",")}`;

export const averageCriteria = (reviews) => {
  if (!reviews?.length) return null;
  return Object.fromEntries(
    COMPARISON_CRITERIA.map(({ key }) => [
      key,
      reviews.reduce((sum, review) => sum + (review[key] || 0), 0) / reviews.length,
    ])
  );
};

// Flags the best value in a row. Nothing is flagged when fewer than two courses
// have a value or when all values look the same after rounding.
export const findBest = (values, better) => {
  const rounded = values.map((v) => (v == null ? null : Number(v.toFixed(1))));
  const known = rounded.filter((v) => v != null);
  const best = better === "high" ? Math.max(...known) : Math.min(...known);
  const hasDifference = known.some((v) => v !== best);
  return rounded.map((v) => hasDifference && v === best);
};
