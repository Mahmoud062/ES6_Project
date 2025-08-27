
document.addEventListener("DOMContentLoaded", function () {
    let storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    let currentUser = storedUsers[storedUsers.length - 1];

    if (currentUser && currentUser.name) {
        document.getElementById("userName").textContent = currentUser.name;
    } else {
        window.location.href = "../pages/login.html";
    }

    document.getElementById("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("users");
        window.location.href = "../pages/login.html";
    });

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById("darkModeToggle");
    darkModeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("darkMode", document.body.classList.contains("dark-mode") ? "enabled" : "disabled");
    });

    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }
});

function goHome() {
    window.location.href = "../pages/index.html";
}

// Bike Animation (Looping)
anime({
    targets: '#bike',
    translateX: [0, window.innerWidth + 200],
    duration: 4000,
    easing: 'easeInOutQuad',
    loop: true
});

// Text Animation
anime({
    targets: 'h1, p',
    opacity: [0, 1],
    translateY: [50, 0],
    duration: 1000,
    easing: 'easeOutExpo',
    delay: anime.stagger(300)
});

// Back to Top Button
window.onscroll = function () {
    let btn = document.getElementById("backToTop");
    btn.style.display = (document.documentElement.scrollTop > 200) ? "block" : "none";
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
