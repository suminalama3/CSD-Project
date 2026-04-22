document.getElementById("registerBtn").addEventListener("click", () => {
  const user = document.getElementById("regUser").value.trim();
  const pass = document.getElementById("regPass").value.trim();

  if (user === "" || pass === "") {
    document.getElementById("registerMessage").textContent = "Please fill all fields.";
    return;
  }

  if (localStorage.getItem("user_" + user)) {
    document.getElementById("registerMessage").textContent = "Username already exists.";
    return;
  }

  // Save account
  localStorage.setItem("user_" + user, pass);

  // IMPORTANT: use innerHTML so the link becomes clickable
  document.getElementById("registerMessage").innerHTML =
    `Account created! <a href="login.html">Click here to log in</a>.`;
});

