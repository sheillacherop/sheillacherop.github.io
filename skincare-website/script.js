// Skin by Zola - Interactive JS 🌸❤️

// 1️⃣ Confirm JS is working
console.log("Skin by Zola JS connected");

// 2️⃣ WhatsApp order buttons for hero + product cards
const orderButtons = document.querySelectorAll('.btn');

orderButtons.forEach(button => {
  button.addEventListener('click', function () {
    window.open(
      'https://wa.me/254700000000?text=Hello%20Skin%20by%20Zola,%20I%20would%20like%20to%20order.🌸❤️',
      '_blank'
    );
  });
});

// 3️⃣ Navbar color change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = '#fff0f5'; // lavender-pink
    navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
  } else {
    navbar.style.backgroundColor = 'white';
    navbar.style.boxShadow = 'none';
  }
});

// 4️⃣ Simple review slider (horizontal scroll)
const slider = document.querySelector('.review-slider');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});
slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2; // scroll-fast
  slider.scrollLeft = scrollLeft - walk;
});

// 5️⃣ Optional: floating emojis effect on home page
const hero = document.querySelector('.hero');
for (let i = 0; i < 10; i++) {
  const emoji = document.createElement('div');
  emoji.textContent = i % 2 === 0 ? '🌸' : '❤️';
  emoji.style.position = 'absolute';
  emoji.style.fontSize = `${Math.random()*30 + 20}px`;
  emoji.style.top = `${Math.random()*80}%`;
  emoji.style.left = `${Math.random()*90}%`;
  emoji.style.opacity = Math.random();
  emoji.style.transition = 'transform 5s linear';
  hero.appendChild(emoji);

  // Animate floating
  setInterval(() => {
    emoji.style.transform = `translateY(-${Math.random()*20 + 10}px)`;
  }, 2000 + Math.random()*3000);
}
v



