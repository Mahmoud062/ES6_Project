// whn load the page   
document.addEventListener("DOMContentLoaded", function () {
    
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (currentUser && currentUser.name) {
        document.getElementById("userName").textContent = currentUser.name;
    } else {
        window.location.href = "../pages/login.html";
    }
    // logout  
    document.getElementById("logoutBtn").addEventListener("click", function () {
        localStorage.removeItem("user");
        window.location.href = "../pages/login.html";
    });

    //   dark mode
    const darkModeToggle = document.getElementById("darkModeToggle");
    darkModeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("darkMode", document.body.classList.contains("dark-mode") ? "enabled" : "disabled");
    });
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
    }

    //   load carts
    loadCart();
});

//     load carts from localStorage
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItems = document.getElementById("cartItems");
    const totalAmount = document.getElementById("totalAmount");
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartItems.innerHTML += `
            <div class="card p-2 mb-2">
                <div class="d-flex justify-content-between align-items-center">
                    <span>${item.title} - $${item.price}</span>
                    <div>
                        <button class="btn btn-outline-secondary" onclick="updateQuantity(${index}, -1)">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="btn btn-outline-secondary" onclick="updateQuantity(${index}, 1)">+</button>
                        <button class="btn btn-danger ms-2" onclick="removeItem(${index})">❌</button>
                    </div>
                </div>
            </div>`; 
    });

    totalAmount.innerText = `$${total.toFixed(2)}`;
}

//   update quantity 
function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// remove element 
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}


// confirmation 
function checkout() {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "../pages/shipping.html"; 

}

//   to top 
window.onscroll = function () {
    let btn = document.getElementById("backToTop");
    btn.style.display = (document.documentElement.scrollTop > 200) ? "block" : "none";
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}
