import { initForm } from "./pledgeForm";
import { updateKPIs } from "./kpi";
import { renderPledgeWall } from "./data";

document.getElementById("takePledgeBtn")?.addEventListener("click", () => {
  document.getElementById("pledge")?.scrollIntoView({ behavior: "smooth" });
});

// Initialize all modules
initForm();
updateKPIs();
renderPledgeWall();
