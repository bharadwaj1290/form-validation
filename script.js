const form = document.getElementById('myForm');

function validateName() {
  const name = document.getElementById('name').value.trim();
  const error = document.getElementById('nameError');
  if (name.length < 5) {
    error.textContent = "Name must be at least 5 characters";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateEmail() {
  const email = document.getElementById('email').value;
  const error = document.getElementById('emailError');
  if (!email.includes("@")) {
    error.textContent = "Enter a valid email";
    return false;
  }
  error.textContent = "";
  return true;
}

function validatePhone() {
  const phone = document.getElementById('phone').value;
  const error = document.getElementById('phoneError');
  if (phone === "123456789" || !/^\d{10}$/.test(phone)) {
    error.textContent = "Enter a valid 10-digit phone number";
    return false;
  }
  error.textContent = "";
  return true;
}

function validatePassword() {
  const name = document.getElementById('name').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const error = document.getElementById('passwordError');
  
  if (password.length < 8 || password.toLowerCase() === "password" || password.toLowerCase() === name) {
    error.textContent = "Password is too weak";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateConfirmPassword() {
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const error = document.getElementById('confirmPasswordError');
  
  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match";
    return false;
  }
  error.textContent = "";
  return true;
}

form.addEventListener('submit', function(e) {
  e.preventDefault();

  if (
    validateName() &&
    validateEmail() &&
    validatePhone() &&
    validatePassword() &&
    validateConfirmPassword()
  ) {
    alert("Form submitted successfully!");
    form.reset();
  } else {
    alert("Please correct errors before submitting");
  }
});
