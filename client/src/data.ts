interface Pledge {
  id: number;
  name: string;
  state: string;
  profile: string;
  commitments: string[];
  date: string;
}

const pledges: Pledge[] = [];

export function addPledge(
  name: string,
  state: string,
  profile: string,
  commitments: string[]
): Pledge {
  const pledge: Pledge = {
    id: pledges.length + 1,
    name,
    state,
    profile,
    commitments,
    date: new Date().toLocaleDateString(),
  };
  pledges.push(pledge);
  renderPledgeWall();
  return pledge;
}

export function getPledges() {
  return pledges;
}

export function renderPledgeWall() {
  const tbody = document.getElementById("pledgeTableBody");
  if (!tbody) return;
  tbody.innerHTML = pledges
    .map(
      (p) => `
      <tr class="border-b border-green-200">
        <td class="p-2">${p.id}</td>
        <td class="p-2">${p.name}</td>
        <td class="p-2">${p.date}</td>
        <td class="p-2">${p.state}</td>
        <td class="p-2">${p.profile}</td>
        <td class="p-2">${"⭐".repeat(p.commitments.length)}</td>
      </tr>`
    )
    .join("");
}
