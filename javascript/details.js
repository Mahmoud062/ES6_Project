document.addEventListener("DOMContentLoaded", function () {
// get id from query string
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));
  
    const products = [
      { id: 1, title: "samsung-a14", price: 5000.99, image: "/images/ph1.jpg", category: "phones", quantity: 10 },
      { id: 2, title: "laptop-z51", price: 12600.99, image: "/images/lab1.jpg", category: "laptops", quantity: 5 },
      { id: 3, title: "samsung-a24", price: 15400.99, image: "/images/ph2.jpg", category: "phones", quantity: 8 },
      { id: 4, title: "accessories-a", price: 1000.99, image: "/images/acc1.jpg", category: "accessories", quantity: 15 },
      { id: 5, title: "laptop-z52", price: 20000.99, image: "/images/la2.jpg", category: "laptops", quantity: 3 },
      { id: 6, title: "samsung-a34", price: 18000.99, image: "/images/ph3.jpg", category: "phones", quantity: 7 },
      { id: 7, title: "accessories-b", price: 2200.99, image: "/images/acc2.jpg", category: "accessories", quantity: 12 },
      { id: 8, title: "laptop-z54", price: 14600.99, image: "/images/lab3.jpg", category: "laptops", quantity: 4 },
      { id: 9, title: "samsung-a44", price: 47000.99, image: "/images/ph4.jpg", category: "phones", quantity: 6 },
      { id: 10, title: "laptop-z56", price: 23000.2, image: "/images/lab4.jpg", category: "laptops", quantity: 5 },
      { id: 11, title: "samsung-a54", price: 7500.5, image: "/images/ph5.jpg", category: "phones", quantity: 9 },
      { id: 12, title: "accessories-c", price: 1800.99, image: "/images/acc3.jpg", category: "accessories", quantity: 20 },
      { id: 13, title: "laptop-z58", price: 26000.99, image: "/images/lab5.jpg", category: "laptops", quantity: 2 },
      { id: 14, title: "samsung-a64", price: 9400.99, image: "/images/ph6.jpg", category: "phones", quantity: 8 },
      { id: 15, title: "accessories-d", price: 4500.99, image: "/images/acc4.jpg", category: "accessories", quantity: 10 },
      { id: 16, title: "laptop-z60", price: 14000.99, image: "/images/lab6.jpg", category: "laptops", quantity: 4 }
    ];
  
// find product by id 
    const product = products.find(p => p.id === productId);
  
    if (product) {
      // product details 
      document.querySelector(".product-image").src = product.image;
      document.querySelector(".product-details").innerHTML = `
        <h2>${product.title}</h2>
        <p><strong>Price:</strong> <span class="price">$${product.price}</span></p>
        <p><strong>Quantity:</strong> ${product.quantity}</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <button id="addToCart" class="add-to-cart-btn">Add to Cart</button>
      `;
    } else {
      document.querySelector(".product-container").innerHTML = "<p>product is runout.</p>";
    }
  
    // check user
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (currentUser && currentUser.name) {
      document.getElementById("userName").textContent = currentUser.name;
    } else {
      window.location.href = "../pages/login.html";
    }
  
    document.getElementById("logoutBtn").addEventListener("click", function () {
      localStorage.removeItem("user");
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
  
    // Add to Cart
    const addToCartBtn = document.getElementById("addToCart");
    if (addToCartBtn) {
      addToCartBtn.addEventListener("click", function () {
        let productToAdd = {
          title: product.title,
          price: product.price,
          quantity: product.quantity,
          category: product.category,
          image: product.image
        };
  
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.push(productToAdd);
        localStorage.setItem("cart", JSON.stringify(cart));
  
        addToCartBtn.innerText = "✅ Added!";
        setTimeout(() => {
          addToCartBtn.innerText = "Add to Cart";
        }, 1500);
      });
    }
  });
  
  window.onscroll = function () {
    let btn = document.getElementById("backToTop");
    btn.style.display = (document.documentElement.scrollTop > 200) ? "block" : "none";
  };
  
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  