const { boardingStatus } = require("../../../../boarding.js");

// These examples come from dispatch, independently of the unit test suite.
const cases = [
  [11, "Scheduled"],
  [10, "Boarding"],
  [9, "Boarding"],
  [1, "Boarding"],
  [0, "Departed"],
  [-1, "Departed"],
];

let passed = 0;
for (const [minutes, expected] of cases) {
  const actual = boardingStatus(minutes);
  if (actual === expected) {
    passed++;
  } else {
    console.error(`${minutes} min: expected ${expected}, got ${actual}`);
  }
}

console.log(`${passed}/${cases.length} dispatch checks passed`);
if (passed !== cases.length) process.exitCode = 1;
