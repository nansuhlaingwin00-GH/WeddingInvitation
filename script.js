// Change this date to your own wedding date. Format: YYYY-MM-DDTHH:MM:SS
const weddingDate = new Date("2027-02-16T07:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  const ids = ["days", "hours", "minutes", "seconds"];

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = "<p>Today is the day! Let’s celebrate!</p>";
    return;
  }

  const values = [
    Math.floor(diff / (1000 * 60 * 60 * 24)),
    Math.floor((diff / (1000 * 60 * 60)) % 24),
    Math.floor((diff / (1000 * 60)) % 60),
    Math.floor((diff / 1000) % 60)
  ];

  ids.forEach((id, index) => {
    document.getElementById(id).textContent =
      index === 0 ? String(values[index]).padStart(3, "0") : String(values[index]).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


const audio = document.getElementById('bgMusic');
// const params = new URLSearchParams(window.location.search);

// if (params.get('play') === 'true') {
//   audio.play()
// } else {
//   audio.pause();
//   audio.currentTime = 0;
// }

const url = new URL(window.location.href);
const shouldPlay = url.searchParams.get("play") === "true";

// Default to play=false unless explicitly requested on this load
if (shouldPlay) {
  audio.play().catch(() => {});
} else {
  audio.pause();
  url.searchParams.set("play", "false");
  history.replaceState(null, "", url.toString());
}

function resetInvitationState() {
  audio.pause();
  audio.currentTime = 0;

  // Clear app state
  sessionStorage.clear();
  localStorage.removeItem("invitation_playing");
  localStorage.removeItem("invitation_rsvp");

  // Best-effort URL update (may not persist if the tab is restored)
  try {
    const currentUrl = new URL(window.location.href);
    currentUrl.searchParams.set("play", "false");
    history.replaceState(null, "", currentUrl.toString());
  } catch (_) {}
}

window.addEventListener("pagehide", resetInvitationState);

