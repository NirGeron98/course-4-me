import {
  averageCriteria,
  comparisonPath,
  findBest,
  parseCourseNumbers,
} from "./courseComparison";

test("course numbers survive a round trip through the link", () => {
  const param = new URLSearchParams(comparisonPath(["101", "A 2"]).split("?")[1]);
  expect(parseCourseNumbers(param.get("courses"))).toEqual(["101", "A 2"]);
});

test("repeated, empty and extra course numbers are dropped", () => {
  expect(parseCourseNumbers("1,1,,2,3,4")).toEqual(["1", "2", "3"]);
  expect(parseCourseNumbers(null)).toEqual([]);
});

test("averages each criterion, and a course without reviews has none", () => {
  const reviews = [{ difficulty: 2 }, { difficulty: 5 }];
  expect(averageCriteria(reviews).difficulty).toBe(3.5);
  expect(averageCriteria([])).toBeNull();
});

test("best value depends on the direction of the criterion", () => {
  expect(findBest([3, 4.5, null], "high")).toEqual([false, true, false]);
  expect(findBest([3, 4.5, 3], "low")).toEqual([true, false, true]);
});

test("no best value without a visible difference", () => {
  expect(findBest([4.01, 4.04], "high")).toEqual([false, false]);
  expect(findBest([4, null], "high")).toEqual([false, false]);
  expect(findBest([null, null], "low")).toEqual([false, false]);
});
