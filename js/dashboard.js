// -----------------------------
// LOGIN CHECK
// -----------------------------
const currentUser = localStorage.getItem("loggedInUser");

if (!currentUser) {
  window.location.href = "login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
const loginBanner = document.getElementById("loginBanner");
const bannerUser = document.getElementById("bannerUser");

// Show login banner
if (loginBanner && bannerUser) {
  loginBanner.style.display = "block";
  bannerUser.textContent = currentUser;
}

// Show logout button
if (logoutBtn) logoutBtn.style.display = "inline-block";

// Logout
logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});

// -----------------------------
// DASHBOARD USERNAME
// -----------------------------
const dashUserSpan = document.getElementById("dashUser");
if (dashUserSpan) dashUserSpan.textContent = currentUser;

// -----------------------------
// LOAD CONTACT SUBMISSIONS
// -----------------------------
const dashSubmissions = document.getElementById("dashSubmissions");

if (dashSubmissions) {
  const saved = JSON.parse(localStorage.getItem("contactHistory_" + currentUser)) || [];

  if (saved.length === 0) {
    dashSubmissions.innerHTML = "<p>No contact submissions yet.</p>";
  } else {
    saved.slice().reverse().forEach(item => {
      const card = document.createElement("div");
      card.className = "submission-card";
      card.innerHTML = `
        <p><strong>Name:</strong> ${item.name}</p>
        <p><strong>Email:</strong> ${item.email}</p>
        <p><strong>Age:</strong> ${item.age}</p>
        <p><strong>Symptoms:</strong> ${item.symptoms || "Not specified"}</p>
        <p><strong>When started:</strong> ${item.when || "Not specified"}</p>
        <p><strong>Message:</strong> ${item.message}</p>
        <p><strong>Submitted:</strong> ${item.date}</p>
      `;
      dashSubmissions.appendChild(card);
    });
  }
}

