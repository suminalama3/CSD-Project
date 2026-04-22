// ======================================================
// 1. USER + NAVIGATION STATE
// ======================================================
const currentUser = localStorage.getItem("loggedInUser");

const loginLink = document.getElementById("loginLink");
const dashboardLink = document.getElementById("dashboardLink");
const logoutBtn = document.getElementById("logoutBtn");

// Update navigation based on login state
function updateNavigation() {
  if (currentUser) {
    loginLink.style.display = "none";
    dashboardLink.style.display = "inline-block";
    logoutBtn.style.display = "inline-block";
  } else {
    loginLink.style.display = "inline-block";
    dashboardLink.style.display = "none";
    logoutBtn.style.display = "none";
  }
}

updateNavigation();

// Logout
logoutBtn?.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});


// ======================================================
// 2. CONTACT FORM PROTECTION
// ======================================================
const form = document.getElementById("contactForm");
const error = document.getElementById("formError");
const submissions = document.getElementById("submissions");

if (!currentUser) {
  const box = document.createElement("div");
  box.className = "login-warning";
  box.innerHTML = `
    <h3>🔒 Login Required</h3>
    <p>You need an account to submit the contact form.</p>
    <div class="warning-buttons">
      <a href="register.html" class="btn">Register</a>
      <a href="login.html" class="btn secondary">Login</a>
    </div>
  `;
  document.body.prepend(box);

  form.style.opacity = "0.4";
  form.style.pointerEvents = "none";
}


// ======================================================
// 3. LOAD EXISTING SUBMISSIONS
// ======================================================
if (currentUser) {
  const saved = JSON.parse(localStorage.getItem("contactHistory_" + currentUser)) || [];

  saved.forEach(item => {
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
    submissions.prepend(card);
  });
}


// ======================================================
// 4. FORM SUBMISSION
// ======================================================
form.addEventListener("submit", (e) => {
  e.preventDefault();
  error.textContent = "";

  if (!currentUser) {
    error.textContent = "You must be logged in to submit.";
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = document.getElementById("age").value.trim();
  const message = document.getElementById("message").value.trim();
  const when = document.getElementById("when").value;
  const symptoms = document.getElementById("symptoms").value.trim();

  if (!name || !email || !age || !message) {
    error.textContent = "Please fill in all required fields.";
    return;
  }

  if (!email.includes("@")) {
    error.textContent = "Please enter a valid email address.";
    return;
  }

  if (message.length < 20) {
    error.textContent = "Message should be at least 20 characters.";
    return;
  }

  const now = new Date();
  if (when) {
    const whenDate = new Date(when);
    if (whenDate > now) {
      error.textContent = "Symptom start time cannot be in the future.";
      return;
    }
  }

  // Create card
  const card = document.createElement("div");
  card.className = "submission-card";
  card.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>Symptoms:</strong> ${symptoms || "Not specified"}</p>
    <p><strong>When started:</strong> ${when || "Not specified"}</p>
    <p><strong>Message:</strong> ${message}</p>
    <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
  `;
  submissions.prepend(card);

  // Save to history
  let history = JSON.parse(localStorage.getItem("contactHistory_" + currentUser)) || [];

  history.push({
    name,
    email,
    age,
    symptoms,
    when,
    message,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("contactHistory_" + currentUser, JSON.stringify(history));

  form.reset();
});

