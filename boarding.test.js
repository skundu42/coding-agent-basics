const test = require("node:test");
const assert = require("node:assert/strict");
const { boardingStatus } = require("./boarding.js");

test("eleven minutes before departure is too early", () => {
  assert.equal(boardingStatus(11), "Scheduled");
});

test("passengers can board with nine minutes left", () => {
  assert.equal(boardingStatus(9), "Boarding");
});

test("boarding closes at departure", () => {
  assert.equal(boardingStatus(0), "Departed");
});

test("a flight that has left stays departed", () => {
  assert.equal(boardingStatus(-1), "Departed");
});
