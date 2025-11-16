// Switch between Sign In and Sign Up
const showSignup = document.getElementById("showSignup");
const showSignin = document.getElementById("showSignin");
const signinForm = document.getElementById("signinForm");
const signupForm = document.getElementById("signupForm");

showSignup.addEventListener("click", (e) => {
  e.preventDefault();
  signinForm.classList.add("hidden");
  signupForm.classList.remove("hidden");
});

showSignin.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.add("hidden");
  signinForm.classList.remove("hidden");
});

// Sign Up
document.getElementById("signup").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);

  alert("Account created successfully!");
  window.location.href = "home.html";
});

// Sign In
document.getElementById("signin").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value.trim();

  if (email && password.length >= 6) {
    localStorage.setItem("userEmail", email);
    alert("Login successful!");
    window.location.href = "home.html";
  } else {
    alert("Please enter valid credentials.");
  }
});