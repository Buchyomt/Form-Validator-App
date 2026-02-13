// Select form elements
const form = document.getElementById("studentForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const course = document.getElementById("course");
const terms = document.getElementById("terms");

// Error elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const ageError = document.getElementById("ageError");
const genderError = document.getElementById("genderError");
const courseError = document.getElementById("courseError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const termsError = document.getElementById("termsError");

// Course list using array
const courses = ["Computer Science", "Engineering", "Business", "Arts"];

// Populate dropdown
courses.forEach(courseName => {
  const option = document.createElement("option");
  option.value = courseName;
  option.textContent = courseName;
  course.appendChild(option);
});

// Helper function
function showError(element, message) {
  element.textContent = message;
}

function clearError(element) {
  element.textContent = "";
}

// Form submit event
form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent submission

  let isValid = true;

  // Full Name validation
  const nameValue = fullName.value.trim();
  const nameRegex = /^[A-Za-z]+(\s[A-Za-z]+)+$/;

  if (nameValue === "") {
    showError(nameError, "Full name is required");
    isValid = false;
  } else if (!nameRegex.test(nameValue)) {
    showError(nameError, "Enter at least two words, letters only");
    isValid = false;
  } else {
    clearError(nameError);
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
    showError(emailError, "Email is required");
    isValid = false;
  } else if (!emailRegex.test(email.value)) {
    showError(emailError, "Invalid email format");
    isValid = false;
  } else {
    clearError(emailError);
  }

  // Phone validation
  if (phone.value.trim() === "") {
    showError(phoneError, "Phone number is required");
    isValid = false;
  } else if (!/^\d{11}$/.test(phone.value)) {
    showError(phoneError, "Phone must be exactly 11 digits");
    isValid = false;
  } else {
    clearError(phoneError);
  }

  // Age validation
  const ageValue = Number(age.value);
  if (age.value.trim() === "") {
    showError(ageError, "Age is required");
    isValid = false;
  } else if (isNaN(ageValue) || ageValue < 16 || ageValue > 60) {
    showError(ageError, "Age must be between 16 and 60");
    isValid = false;
  } else {
    clearError(ageError);
  }

  // Gender validation
  const genderChecked = document.querySelector('input[name="gender"]:checked');
  if (!genderChecked) {
    showError(genderError, "Please select a gender");
    isValid = false;
  } else {
    clearError(genderError);
  }

  // Course validation
  if (course.value === "") {
    showError(courseError, "Please select a course");
    isValid = false;
  } else {
    clearError(courseError);
  }

  // Password validation
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (password.value === "") {
    showError(passwordError, "Password is required");
    isValid = false;
  } else if (!passwordRegex.test(password.value)) {
    showError(passwordError, "Password must be 8+ chars, 1 uppercase & 1 number");
    isValid = false;
  } else {
    clearError(passwordError);
  }

  // Confirm password
  if (confirmPassword.value !== password.value) {
    showError(confirmError, "Passwords do not match");
    isValid = false;
  } else {
    clearError(confirmError);
  }

  // Terms validation
  if (!terms.checked) {
    showError(termsError, "You must accept the terms");
    isValid = false;
  } else {
    clearError(termsError);
  }

  // Final result
  if (isValid) {
    alert("Registration successful!");
    form.reset();
  }
  
});
