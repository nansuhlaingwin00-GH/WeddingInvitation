// Change this date to your own wedding date. Format: YYYY-MM-DDTHH:MM:SS
const weddingDate = new Date("2027-06-20T16:00:00");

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

const music = document.getElementById("bgMusic");

async function startMusic() {
    try {
        await music.play();

        document.removeEventListener("click", startMusic);
        document.removeEventListener("touchstart", startMusic);
    } catch (error) {
        console.error("Music playback failed:", error);
    }
}

document.addEventListener("click", startMusic);
document.addEventListener("touchstart", startMusic);

// Demo RSVP: no database, no server, and no data is stored.
// document.getElementById("rsvp-form").addEventListener("submit", event => {
//   event.preventDefault();
//   const name = document.getElementById("guest-name").value.trim();
//   const attendance = document.getElementById("attendance").value;
//   const guests = document.getElementById("guests").value;
//   const result = document.getElementById("form-result");

//   if (!name || !attendance) return;

//   result.textContent = attendance === "Happily accepts"
//     ? `Thank you, ${name}! We look forward to celebrating with you (${guests} guest${guests === "1" ? "" : "s"}).`
//     : `Thank you for letting us know, ${name}. You will be missed!`;
//   event.target.reset();
// });
