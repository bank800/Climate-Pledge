import { getPledges } from "./data";

export function updateKPIs() {
  const pledges = getPledges();
  const total = pledges.length;
  const students = pledges.filter((p) => p.profile === "Student").length;
  const professionals = pledges.filter(
    (p) => p.profile === "Working Professional"
  ).length;

  (document.getElementById("achievedPledges") as HTMLElement).textContent =
    total.toString();
  (document.getElementById("studentCount") as HTMLElement).textContent =
    students.toString();
  (document.getElementById("proCount") as HTMLElement).textContent =
    professionals.toString();
}
