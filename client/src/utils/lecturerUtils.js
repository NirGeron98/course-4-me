// Newer lecturers have a populated `departments` array; older ones have a
// comma-separated `department` string.
export const getLecturerDepartments = (lecturer) => {
  const names = (lecturer?.departments || []).map((d) => d?.name).filter(Boolean);
  if (names.length > 0) return names;
  return splitDepartments(lecturer?.department);
};

export const splitDepartments = (department) => {
  if (Array.isArray(department)) return department;
  return (department || "").split(",").map((d) => d.trim()).filter(Boolean);
};
