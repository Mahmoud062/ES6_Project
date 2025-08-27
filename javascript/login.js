
document.getElementById("togglePassword").addEventListener("click", function() {
    let passwordField = document.getElementById("password");
    passwordField.type = passwordField.type === "password" ? "text" : "password";
});

document.getElementById("toggleMode").addEventListener("click", function() {
    document.body.classList.toggle("bg-dark");
    document.body.classList.toggle("text-white");
});

document.getElementById("loginForm").addEventListener("submit", function(event) {
event.preventDefault();
let email = document.getElementById("email").value.trim();
let password = document.getElementById("password").value;
let rememberMe = document.getElementById("rememberMe").checked;
let isValid = true;

document.querySelectorAll(".error-message").forEach(e => e.innerText = "");

if (email === "" || !email.includes("@")) {
document.getElementById("emailError").innerText = "Valid email is required";
isValid = false;
}

if (password.length < 6) {
document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
isValid = false;
}

if (isValid) {
let users = JSON.parse(localStorage.getItem("users")) || [];
let validUser = users.find(user => user.email === email && user.password === password);

if (validUser) {
    if (rememberMe) {
        localStorage.setItem("rememberedEmail", email);
    } else {
        localStorage.removeItem("rememberedEmail");
    }
    localStorage.setItem("user", JSON.stringify(validUser));  // Store the user information in localStorage
    localStorage.setItem("isLoggedIn", "true");
    document.getElementById("loginConfirmation").innerText = "Login successful!";
    setTimeout(() => {
        window.location.href = "../pages/index.html";
    }, 2000);
} else {
    document.getElementById("emailError").innerText = "Invalid email or password";
}
}
});


let rememberedEmail = localStorage.getItem("rememberedEmail");
if (rememberedEmail) {
    document.getElementById("email").value = rememberedEmail;
    document.getElementById("rememberMe").checked = true;
}