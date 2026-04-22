// -----------------------------
// RESET FIELDS ON PAGE LOAD
// -----------------------------
window.onload = () => {
  document.getElementById("age").value = "";
  ["gender","smoke","bp","diabetes","family","weight","stress","sleep","active"]
    .forEach(id => document.getElementById(id).value = "");
};

// -----------------------------
// CALCULATE BUTTON
// -----------------------------
document.getElementById("calcBtn").addEventListener("click", () => {
  const age = Number(document.getElementById("age").value.trim());
  const gender = document.getElementById("gender").value;
  const smoke = document.getElementById("smoke").value;
  const bp = document.getElementById("bp").value;
  const diabetes = document.getElementById("diabetes").value;
  const family = document.getElementById("family").value;
  const weight = document.getElementById("weight").value;
  const stress = document.getElementById("stress").value;
  const sleep = document.getElementById("sleep").value;
  const active = document.getElementById("active").value;

  // Validation
  if (!age || age < 1 || age > 120 ||
      !gender || !smoke || !bp || !diabetes || !family ||
      !weight || !stress || !sleep || !active) {
    alert("Please complete all fields before calculating.");
    return;
  }

  let score = 0;

  if (age >= 55) score++;

  // Inclusive gender logic
  if (gender === "male" && age >= 50) score++;

  if (smoke === "yes") score++;
  if (bp === "yes") score++;
  if (diabetes === "yes") score++;
  if (family === "yes") score++;

  if (weight === "overweight") score++;
  if (weight === "obese") score += 2;

  if (stress === "medium") score++;
  if (stress === "high") score += 2;

  if (sleep === "poor") score++;
  if (active === "no") score++;

  let result = "Low risk awareness";
  let level = "low";

  if (score >= 4 && score <= 7) {
    result = "Moderate risk awareness";
    level = "moderate";
  }

  if (score >= 8) {
    result = "Higher risk awareness – speak to a GP.";
    level = "high";
  }

  document.getElementById("riskResult").textContent = result;

  ["lowBox", "moderateBox", "highBox"].forEach(id => {
    const box = document.getElementById(id);
    box.style.display = "none";
    box.classList.remove("show");
  });

  const selectedBox = document.getElementById(level + "Box");
  selectedBox.style.display = "block";
  setTimeout(() => selectedBox.classList.add("show"), 10);

  const badge = document.getElementById("riskBadge");
  badge.className = "risk-badge badge-" + level;
  badge.textContent = result;

  const bar = document.getElementById("riskBar");
  if (level === "low") bar.style.width = "30%";
  if (level === "moderate") bar.style.width = "60%";
  if (level === "high") bar.style.width = "90%";

  const list = document.getElementById("nextStepsList");
  const steps = document.getElementById("nextSteps");
  steps.style.display = "block";
  list.innerHTML = "";

  if (level === "low") {
    list.innerHTML += "<li>Maintain a balanced diet and stay active.</li>";
    list.innerHTML += "<li>Continue avoiding smoking.</li>";
    list.innerHTML += "<li>Have routine check-ups with your GP.</li>";
  }

  if (level === "moderate") {
    list.innerHTML += "<li>Reduce salt, sugar, and saturated fats.</li>";
    list.innerHTML += "<li>Monitor your blood pressure regularly.</li>";
    list.innerHTML += "<li>Increase physical activity gradually.</li>";
    list.innerHTML += "<li>Work on improving sleep and reducing stress.</li>";
  }

  if (level === "high") {
    list.innerHTML += "<li>Book a GP appointment for personalised advice.</li>";
    list.innerHTML += "<li>Stop smoking if you smoke.</li>";
    list.innerHTML += "<li>Monitor blood pressure and cholesterol closely.</li>";
    list.innerHTML += "<li>Seek support for stress or sleep issues.</li>";
  }

  // Show disclaimer only after results
  document.getElementById("nhsDisclaimer").style.display = "block";
});







