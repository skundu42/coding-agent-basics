// Negative minutes indicate an overdue first response.
function slaStatus(minutesLeft) {
  if (minutesLeft <= 0) return "Breached";
  if (minutesLeft < 10) return "At risk";
  return "On track";
}

// The browser loads this file directly. Node uses the same function in tests.
if (typeof module !== "undefined") module.exports = { slaStatus };
