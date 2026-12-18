const start = 8 * 60; // Minutes since midnight UTC on the simulated workday.
const incidents = [
  { id: "INC-1046", title: "Payroll export failed", team: "Finance Systems", priority: "P2", due: start - 2 },
  { id: "INC-1047", title: "VPN connection timeout", team: "Network Services", priority: "P2", due: start + 5 },
  { id: "INC-1048", title: "SSO sign-in failures", team: "Identity & Access", priority: "P1", due: start + 10 },
  { id: "INC-1049", title: "Delayed invoice processing", team: "Finance Systems", priority: "P2", due: start + 11 },
  { id: "INC-1050", title: "Reporting data out of date", team: "Data Platform", priority: "P3", due: start + 25 },
];

let now = start;
let filter = "All";
const time = document.querySelector("#time");
const rows = document.querySelector("tbody");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
const filters = document.querySelector("#filters");

function formatTime(minutes) {
  const hours = Math.floor(minutes / 60);
  return [hours, minutes % 60].map(n => String(n).padStart(2, "0")).join(":");
}

for (const name of ["All", "Breached", "At risk", "On track"]) {
  const button = document.createElement("button");
  button.dataset.status = name;
  button.onclick = () => {
    filter = name;
    showQueue(now);
  };
  filters.append(button);
}

function showQueue(minutes) {
  now = minutes;
  time.textContent = formatTime(now) + " UTC";
  back.disabled = now <= start - 15;
  next.disabled = now >= start + 30;

  const queue = incidents.map(incident => ({
    ...incident,
    status: slaStatus(incident.due - now),
  }));
  for (const button of filters.children) {
    const name = button.dataset.status;
    const count = queue.filter(item => name === "All" || item.status === name).length;
    button.textContent = name + " (" + count + ")";
    button.setAttribute("aria-pressed", name === filter);
  }

  rows.replaceChildren();
  for (const item of queue) {
    if (filter !== "All" && item.status !== filter) continue;
    const incident = rows.insertRow();
    const title = incident.insertCell();
    title.textContent = item.title;
    const id = document.createElement("small");
    id.textContent = item.id;
    title.append(id);
    const team = incident.insertCell();
    team.className = "team";
    team.textContent = item.team;
    const priority = incident.insertCell();
    priority.className = "priority";
    priority.textContent = item.priority;
    incident.insertCell().textContent = formatTime(item.due);
    const remaining = incident.insertCell();
    remaining.className = "remaining";
    remaining.textContent = Math.max(0, item.due - now) + " min";
    const badge = document.createElement("span");
    badge.dataset.status = item.status;
    badge.textContent = item.status;
    incident.insertCell().append(badge);
  }
  document.querySelector("#empty").hidden = rows.rows.length > 0;
}

back.onclick = () => showQueue(now - 1);
next.onclick = () => showQueue(now + 1);
document.querySelector("#reset").onclick = () => showQueue(start);
showQueue(start);
