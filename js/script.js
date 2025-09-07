document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
});


document.addEventListener("DOMContentLoaded", function () {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const container = document.querySelector('.slideshow-container');
  let slideInterval;
  let observer;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
        dots[i].classList.add('active');
      }
    });
    currentSlide = index;
  }

  function changeSlide(step) {
    currentSlide = (currentSlide + step + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  function startSlider() {
    slideInterval = setInterval(() => {
      changeSlide(1);
    }, 9000);
  }

  function pauseSlider() {
    clearInterval(slideInterval);
  }

  // Expose for inline onclick
  window.showSlide = function(index) {
    pauseSlider();
    showSlide(index);
    startSlider();
  };

  window.changeSlide = function(step) {
    pauseSlider();
    changeSlide(step);
    startSlider();
  };

  // Your observer setup and initialization code unchanged
  function setupVisibilityObserver() {
    if (!container) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startSlider();
        } else {
          pauseSlider();
        }
      });
    }, {
      threshold: 0.2
    });
    observer.observe(container);
  }

  if (slides.length && dots.length) {
    showSlide(0);
  }
  setupVisibilityObserver();

  // Carousel controls unchanged...
  const carousel = document.querySelector('.card-carousel');
  const btnLeft = document.querySelector('.carousel-btn.left');
  const btnRight = document.querySelector('.carousel-btn.right');

  btnLeft?.addEventListener('click', () => {
    carousel?.scrollBy({ left: -320, behavior: 'smooth' });
  });

  btnRight?.addEventListener('click', () => {
    carousel?.scrollBy({ left: 320, behavior: 'smooth' });
  });
});

