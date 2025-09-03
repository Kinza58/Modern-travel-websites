// Mobile menu
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
// Hero slider background change
const hero = document.querySelector('.hero');
const slides = document.querySelectorAll('.hero-slider img');
slides.forEach(slide => {
  slide.addEventListener('click', () => {
    hero.style.background = `url(${slide.src}) center/cover no-repeat`;
  });
});
