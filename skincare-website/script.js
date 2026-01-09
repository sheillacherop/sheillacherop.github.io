// Skin by Zola - Simple JavaScript

// 1. Confirm JavaScript is working
console.log("Skin by Zola JS connected");

// 2. WhatsApp order button
const orderButton = document.querySelector('.btn');

if (orderButton) {
  orderButton.addEventListener('click', function () {
    window.open(
      'https://wa.me/254700000000?text=Hello%20Skin%20by%20Zola,%20I%20would%20like%20to%20order.',
      '_blank'
    );
  });
}

// 3. Change navbar style on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = '#fff7ed';
    navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
  } else {
    navbar.style.backgroundColor = 'white';
    navbar.style.boxShadow = 'none';
  }
});

