const start = 8 * 60; // All times are minutes since midnight.
const flights = [
  { id: "SL 101", destination: "Io", departure: start - 2 },
  { id: "SL 204", destination: "Mars", departure: start + 5 },
  { id: "SL 310", destination: "Titan", departure: start + 10 },
  { id: "SL 412", destination: "Europa", departure: start + 11 },
  { id: "SL 505", destination: "Neptune", departure: start + 25 },
];

let now = start;
const time = document.querySelector("#time");
const rows = document.querySelector("tbody");
const back = document.querySelector("#back");
const next = document.querySelector("#next");

function formatTime(minutes) {
  const hours = Math.floor(minutes / 60);
  return [hours, minutes % 60].map(n => String(n).padStart(2, "0")).join(":");
}

function showBoard(minutes) {
  now = minutes;
  time.textContent = formatTime(now);
  back.disabled = now <= start - 15;
  next.disabled = now >= start + 30;

  rows.replaceChildren();
  for (const flight of flights) {
    const remaining = flight.departure - now;
    const status = boardingStatus(remaining);
    const row = rows.insertRow();
    row.insertCell().textContent = formatTime(flight.departure);
    const destination = row.insertCell();
    destination.textContent = flight.destination;
    destination.className = flight.destination.toLowerCase();
    const number = row.insertCell();
    number.textContent = flight.id;
    number.className = "flight";
    row.insertCell().textContent = remaining > 0 ? remaining + " min" : "—";
    const label = row.insertCell();
    label.textContent = status;
    label.className = status.toLowerCase();
  }
}

back.onclick = () => showBoard(now - 1);
next.onclick = () => showBoard(now + 1);
document.querySelector("#reset").onclick = () => showBoard(start);
showBoard(start);
