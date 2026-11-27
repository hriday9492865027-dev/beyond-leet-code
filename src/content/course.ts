// Course index - Beyond LeetCode
// Exactly 4 days. Day 5 is strictly excluded.

import { CourseData } from './types';
import { day1Data } from './day-1';
import { day2Data } from './day-2';
import { day3Data } from './day-3';
import { day4Data } from './day-4';

export const courseData: CourseData = {
  title: "Beyond LeetCode",
  subtitle: "A four-day workshop on algorithmic problem-solving patterns",
  days: [day1Data, day2Data, day3Data, day4Data],
};

// BUILD-TIME DAY 5 EXCLUSION VALIDATION
// This assertion fails at import time if a Day 5 entry is ever added
if (courseData.days.some(d => d.dayNumber === 5 || d.id.includes("day-5"))) {
  throw new Error("DAY 5 EXCLUSION VIOLATION: Day 5 must never appear in course data.");
}
