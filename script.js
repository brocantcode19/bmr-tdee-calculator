document.getElementById("calcForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const gender = document.getElementById("gender").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const age = parseInt(document.getElementById("age").value);
  const activity = parseFloat(document.getElementById("activity").value);

  // BMR (Mifflin-St Jeor Equation)
  let bmr;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // TDEE
  const tdee = bmr * activity;

  document.getElementById("results").innerHTML = `
    BMR: ${bmr.toFixed(2)} calories/day <br>
    TDEE: ${tdee.toFixed(2)} calories/day
  `;
});

// Share results function
function shareResults() {
  const results = document.getElementById("results").innerText;
  if (results) {
    if (navigator.share) {
      navigator.share({
        title: "BMR & TDEE Results",
        text: results
      });
    } else {
      alert("Sharing not supported on this browser.");
    }
  } else {
    alert("Please calculate results first.");
  }
}
