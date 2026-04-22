// -----------------------------
// LOGIN BUTTON
// -----------------------------
document.getElementById("loginBtn").addEventListener("click", () => {
  const user = document.getElementById("loginUser").value.trim();
  const pass = document.getElementById("loginPass").value.trim();

  const savedPass = localStorage.getItem("user_" + user);

  if (savedPass && savedPass === pass) {
    localStorage.setItem("loggedInUser", user);
    document.getElementById("loginMessage").textContent = "Login successful!";

    // SHOW DASHBOARD LINK
    const dashLink = document.getElementById("dashboardLink");
    if (dashLink) dashLink.style.display = "inline-block";

    // Go to dashboard after login
    window.location.href = "dashboard.html";

  } else {
    document.getElementById("loginMessage").textContent = "Invalid username or password.";
  }
});



