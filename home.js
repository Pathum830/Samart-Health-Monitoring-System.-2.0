window.addEventListener("DOMContentLoaded", () => {
  const userEmail = localStorage.getItem("userEmail") || "Guest";
  const welcome = document.querySelector(".welcome h2");
  welcome.textContent = `Welcome ${userEmail.split('@')[0]} 👋`;
});

document.getElementById("calcBMI").addEventListener("click", function () {
  const height = parseFloat(document.getElementById("height").value) / 100;
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("bmiResult");

  if (height && weight) {
    const bmi = (weight / (height * height)).toFixed(2);
    let status = "";
    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 24.9) status = "Normal";
    else if (bmi < 29.9) status = "Overweight";
    else status = "Obese";
    result.innerText = `Your BMI is ${bmi} (${status})`;
  } else {
    result.innerText = "Please enter valid height and weight.";
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("You have logged out successfully.");
  localStorage.clear();
  window.location.href = "index.html";
});