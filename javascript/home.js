// Scroll to Top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Slider
document.addEventListener('DOMContentLoaded', function() {
  const slidesContainer = document.querySelector('.slides');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const dotsContainer = document.querySelector('.dots');
  let currentSlide = 0;
  const totalSlides = slides.length;
  
  // Slider dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('data-slide', i);
    dotsContainer.appendChild(dot);
    dot.addEventListener('click', function() {
      currentSlide = parseInt(this.getAttribute('data-slide'));
      updateSlider();
    });
  }
  
  function updateSlider() {
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }
  
  nextBtn.addEventListener('click', function() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });
  
  prevBtn.addEventListener('click', function() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
  
  setInterval(function() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }, 3000);
});

// Show Back to Top Button on Scroll
window.addEventListener('scroll', function() {
  const backToTopBtn = document.getElementById('backToTop');
  if (document.documentElement.scrollTop > 100) {
    backToTopBtn.style.display = 'block';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

const darkModeToggle = document.getElementById('darkModeToggle');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const notification = document.getElementById('notification');
let currentPage = 1;

// Products Array
let products = [
  { id: 1, title: "samsung-a14", price: 5000.99, image: "/images/ph1.jpg", category: "phones" },
  { id: 2, title: "laptop-z51", price: 12600.99, image: "/images/lab1.jpg", category: "laptops" },
  { id: 3, title: "samsung-a24", price: 15400.99, image: "/images/ph2.jpg", category: "phones" },
  { id: 4, title: "accessories-a", price: 1000.99, image: "/images/acc1.jpg", category: "accessories" },
  { id: 5, title: "laptop-z52", price: 20000.99, image: "/images/la2.jpg", category: "laptops" },
  { id: 6, title: "samsung-a34", price: 18000.99, image: "/images/ph3.jpg", category: "phones" },
  { id: 7, title: "accessories-b", price: 2200.99, image: "/images/acc2.jpg", category: "accessories" },
  { id: 8, title: "laptop-z54", price: 14600.99, image: "/images/lab3.jpg", category: "laptops" },
  { id: 9, title: "samsung-a44", price: 47000.99, image: "/images/ph4.jpg", category: "phones" },
  { id: 10, title: "laptop-z56", price: 23000.2, image: "/images/lab4.jpg", category: "laptops" },
  { id: 11, title: "samsung-a54", price: 7500.5, image: "/images/ph5.jpg", category: "phones" },
  { id: 12, title: "accessories-c", price: 1800.99, image: "/images/acc3.jpg", category: "accessories" },
  { id: 13, title: "laptop-z58", price: 26000.99, image: "/images/lab5.jpg", category: "laptops" },
  { id: 14, title: "samsung-a64", price: 9400.99, image: "/images/ph6.jpg", category: "phones" },
  { id: 15, title: "accessories-d", price: 4500.99, image: "/images/acc4.jpg", category: "accessories" },
  { id: 16, title: "laptop-z60", price: 14000.99, image: "/images/lab6.jpg", category: "laptops" }
];
let filteredProducts = [...products];

if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}

darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

function checkLoginStatus() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) {
    window.location.href = '../pages/login.html';
  } else {
    userName.textContent = user.name;
  }
}

const user = JSON.parse(localStorage.getItem('user'));
if (!user) {
  window.location.href = '../pages/login.html';
} else {
  userName.textContent = user.name;
}

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('user');
  window.location.href = '../pages/login.html';
});

function renderProducts() {
  const productsContainer = document.getElementById('productsContainer');
  productsContainer.innerHTML = '';
  const startIndex = (currentPage - 1) * 8;
  const endIndex = currentPage * 8;
  const pageProducts = filteredProducts.slice(startIndex, endIndex);

  pageProducts.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('col-md-3', 'mb-4');
    card.innerHTML = `
      <div class="card">
        <img src="${product.image}" alt="${product.title}" class="card-img-top">
        <div class="card-body">
          <h5 class="card-title">${product.title}</h5>
          <p class="card-text">$${product.price}</p>
          <button class="btn btn-primary addToCartBtn" data-id="${product.id}">Add to Cart</button>
          <button class="btn btn-outline-secondary viewDetailsBtn" onclick="window.location.href='../pages/details.html?id=${product.id}'">
            <i class="fa-solid fa-eye"></i>
          </button>
        </div>
      </div>
    `;
    productsContainer.appendChild(card);
  });
  document.getElementById('pageNumber').textContent = currentPage;
}

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    const category = e.target.getAttribute('data-category');
    filteredProducts = category === 'all' ? [...products] : products.filter(product => product.category === category);
    currentPage = 1;
    renderProducts();
  });
});

document.getElementById('prevPage').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderProducts();
  }
});

document.getElementById('nextPage').addEventListener('click', () => {
  const totalPages = Math.ceil(filteredProducts.length / 8);
  if (currentPage < totalPages) {
    currentPage++;
    renderProducts();
  }
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  filteredProducts = products.filter(product => product.title.toLowerCase().includes(query));
  renderProducts();
});

document.addEventListener('click', function(e) {
  const addBtn = e.target.closest('.addToCartBtn');
  if (addBtn) {
    const productId = addBtn.getAttribute('data-id');
    const product = products.find(p => p.id == productId);
    if (product) {
      const productToAdd = { ...product, name: product.title, quantity: 1 };
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(productToAdd);
      localStorage.setItem('cart', JSON.stringify(cart));
      notification.style.display = 'block';
      setTimeout(() => {
        notification.style.display = 'none';
        window.location.href = '../pages/cart.html';
      }, 2000);
    }
  }
});

renderProducts();
checkLoginStatus();
