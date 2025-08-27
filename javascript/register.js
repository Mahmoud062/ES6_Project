
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let isValid = true;

    document.querySelectorAll(".error-message").forEach(e => e.innerText = "");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let existingUser = users.find(user => user.email === email);
    
    if (existingUser) {
        document.getElementById("emailError").innerText = "Email already registered";
        isValid = false;
    }
    
    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        isValid = false;
    }
    
    if (email === "" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").innerText = "Valid email is required";
        isValid = false;
    }
    
    if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        isValid = false;
    }
    
    if (password !== confirmPassword) {
        document.getElementById("confirmPasswordError").innerText = "Passwords do not match";
        isValid = false;
    }
    
    if (isValid) {
        users.push({ name, email, password });
        localStorage.setItem("users", JSON.stringify(users));
        document.getElementById("registerConfirmation").innerText = "Registration successful!";
        setTimeout(() => {
            window.location.href = "../pages/login.html";
        }, 2000);
    }
});

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value;
    let rememberMe = document.getElementById("rememberMe").checked;
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let validUser = users.find(user => user.email === email && user.password === password);

    if (validUser) {
        if (rememberMe) {
            localStorage.setItem("rememberedEmail", email);
        } else {
            localStorage.removeItem("rememberedEmail");
        }
        document.getElementById("loginConfirmation").innerText = "Login successful!";
        setTimeout(() => {
            window.location.href = "../pages/index.html";
        }, 2000);
    } else {
        document.getElementById("loginEmailError").innerText = "Invalid email or password";
    }
});

document.getElementById("showLogin").addEventListener("click", function() {
    document.getElementById("registerCard").style.display = "none";
    document.getElementById("loginCard").classList.remove("hidden");
});

document.getElementById("showRegister").addEventListener("click", function() {
    document.getElementById("loginCard").classList.add("hidden");
    document.getElementById("registerCard").style.display = "block";
});

// Check if there's a remembered email
let rememberedEmail = localStorage.getItem("rememberedEmail");
if (rememberedEmail) {
    document.getElementById("loginEmail").value = rememberedEmail;
    document.getElementById("rememberMe").checked = true;
}
