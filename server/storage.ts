type Pledge = { id: number; name: string; action: string };

let pledges: Pledge[] = [];

export function getPledges() {
  return pledges;
}

export function savePledge(name: string, action: string) {
  const newPledge = { id: Date.now(), name, action };
  pledges.push(newPledge);
  return newPledge;
}
