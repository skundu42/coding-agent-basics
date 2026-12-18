// Minutes are relative to departure. Negative values mean the flight has left.
function boardingStatus(minutesLeft) {
  if (minutesLeft <= 0) return "Departed";
  if (minutesLeft < 10) return "Boarding";
  return "Scheduled";
}

// The browser loads this file directly. Node uses the same function in tests.
if (typeof module !== "undefined") module.exports = { boardingStatus };
