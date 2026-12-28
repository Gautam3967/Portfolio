// Keeps the footer year up to date
document.getElementById("year").textContent = new Date().getFullYear();

// Moves the progress bar and timeline playhead as you scroll
const progress = document.getElementById("progress");
const playhead = document.querySelector(".playhead");

function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const amount = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  progress.style.transform = `scaleX(${amount})`;
  // EDIT: remove the next line to keep the playhead still
  playhead.style.left = `calc(1rem + ${amount} * (100% - 2rem - 3px))`;
}

window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();