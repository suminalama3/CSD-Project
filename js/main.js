// -----------------------------
// LOGIN STATE HANDLING
// -----------------------------
const currentUser = localStorage.getItem("loggedInUser");

const loginLink = document.getElementById("loginLink");
const logoutBtn = document.getElementById("logoutBtn");
const loginBanner = document.getElementById("loginBanner");
const bannerUser = document.getElementById("bannerUser");
const dashboardLink = document.getElementById("dashboardLink");

// If logged in
if (currentUser) {
  if (loginLink) loginLink.style.display = "none";
  if (logoutBtn) logoutBtn.style.display = "inline-block";
  if (loginBanner) loginBanner.style.display = "block";
  if (bannerUser) bannerUser.textContent = currentUser;

  // SHOW DASHBOARD LINK
  if (dashboardLink) dashboardLink.style.display = "inline-block";
}

// Logout
logoutBtn?.addEventListener("click", () => {
  // HIDE DASHBOARD LINK
  if (dashboardLink) dashboardLink.style.display = "none";

  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});

// -----------------------------
// FACT BUTTON
// -----------------------------
document.getElementById("factBtn")?.addEventListener("click", function () {
  const factText = document.getElementById("factText");

  const facts = [
    "Brain stem strokes can affect breathing and heart rate.",
    "They are less common but more dangerous than other strokes.",
    "Immediate medical attention greatly improves survival.",
    "Symptoms can include dizziness, double vision, and slurred speech."
  ];

  const randomFact = facts[Math.floor(Math.random() * facts.length)];

  factText.textContent = randomFact;

  factText.classList.add("show");

  setTimeout(() => {
    factText.classList.remove("show");
    void factText.offsetWidth;
    factText.classList.add("show");
  }, 10);
});


