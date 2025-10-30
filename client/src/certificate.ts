export function generateCertificate(name: string, stars: number) {
  const section = document.getElementById("certificateSection");
  const text = document.getElementById("certificateText");
  const starContainer = document.getElementById("stars");

  if (!section || !text || !starContainer) return;

  text.textContent = `${name}, you're Cool Enough to Care!`;
  starContainer.innerHTML = "⭐".repeat(stars);
  section.classList.remove("hidden");
  section.scrollIntoView({ behavior: "smooth" });
}
