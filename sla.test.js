const test = require("node:test");
const assert = require("node:assert/strict");
const { slaStatus } = require("./sla.js");

test("eleven minutes remaining is on track", () => {
  assert.equal(slaStatus(11), "On track");
});

test("nine minutes remaining triggers a warning", () => {
  assert.equal(slaStatus(9), "At risk");
});

test("the SLA is breached at the deadline", () => {
  assert.equal(slaStatus(0), "Breached");
});

test("an overdue incident stays breached", () => {
  assert.equal(slaStatus(-1), "Breached");
});
