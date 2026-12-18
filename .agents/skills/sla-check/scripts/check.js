const { slaStatus } = require("../../../../sla.js");

// These examples come from the SLA policy, independently of the unit test suite.
const cases = [
  [11, "On track"],
  [10, "At risk"],
  [9, "At risk"],
  [1, "At risk"],
  [0, "Breached"],
  [-1, "Breached"],
];

let passed = 0;
for (const [minutes, expected] of cases) {
  const actual = slaStatus(minutes);
  if (actual === expected) {
    passed++;
  } else {
    console.error(`${minutes} min: expected ${expected}, got ${actual}`);
  }
}

console.log(`${passed}/${cases.length} SLA checks passed`);
if (passed !== cases.length) process.exitCode = 1;
