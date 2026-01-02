const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  let isValid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    setError(nameInput, "Name is required");
    isValid = false;
  } else {
    setSuccess(nameInput);
  }

  // Email validation
  if (!validateEmail(emailInput.value)) {
    setError(emailInput, "Enter a valid email");
    isValid = false;
  } else {
    setSuccess(emailInput);
  }

  // Phone validation
  if (!/^[6-9]\d{9}$/.test(phoneInput.value)) {
    setError(phoneInput, "Enter valid 10-digit phone number");
    isValid = false;
  } else {
    setSuccess(phoneInput);
  }

  // Password validation
  if (passwordInput.value.length < 6) {
    setError(passwordInput, "Password must be at least 6 characters");
    isValid = false;
  } else {
    setSuccess(passwordInput);
  }

  if (isValid) {
    successMsg.textContent = "Form submitted successfully!";
    form.reset();
  } else {
    successMsg.textContent = "";
  }
}

function setError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  error.textContent = message;
}

function setSuccess(input) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  error.textContent = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

