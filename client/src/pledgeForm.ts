import { addPledge } from "./data";
import { generateCertificate } from "./certificate";
import { updateKPIs } from "./kpi";

export function initForm() {
  const form = document.getElementById("pledgeForm") as HTMLFormElement;
  form?.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const state = formData.get("state") as string;
    const profile = formData.get("profile") as string;
    const commitments = formData.getAll("commitment") as string[];

    const newPledge = addPledge(name, state, profile, commitments);
    console.log("✅ New pledge added:", newPledge);


    generateCertificate(name, commitments.length);
    updateKPIs();

    form.reset();
  });
}
