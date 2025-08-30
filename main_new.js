// Otomatis slider untuk section tatib dengan bullet
let tatibCurrent = 0;
let tatibAutoInterval = null;
function startTatibAutoSlider() {
  const slides = document.querySelectorAll('#tatib .slide');
  if (slides.length < 2) return;
  if (tatibAutoInterval) clearInterval(tatibAutoInterval);
  tatibAutoInterval = setInterval(() => {
    tatibCurrent = (tatibCurrent + 1) % slides.length;
    showTatibSlide(tatibCurrent);
    updateTatibBullets(tatibCurrent);
  }, 3500);
}
function updateTatibBullets(idx) {
  const bullets = document.querySelectorAll('#tatib .slider-bullet');
  bullets.forEach((b, i) => {
    if (i === idx) b.classList.add('active');
    else b.classList.remove('active');
  });
}
function resetTatibAutoSlider(idx) {
  tatibCurrent = idx;
  showTatibSlide(tatibCurrent);
  updateTatibBullets(tatibCurrent);
  startTatibAutoSlider();
}
document.addEventListener('DOMContentLoaded', function() {
  startTatibAutoSlider();
  updateTatibBullets(0);
});

// Slider logic for Tatib section
function showTatibSlide(idx) {
  const slides = document.querySelectorAll('#tatib .slide');
  slides.forEach((slide, i) => {
    if (i === idx) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });
  updateTatibBullets(idx);
}

// ...existing code for counter and navbar scroll...
document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll(".count");
  counters.forEach((counter) => {
    counter.innerText = "0";
    const updateCounter = () => {
      const target = +counter.getAttribute("data-target");
      const current = +counter.innerText.replace("+", "");
      const increment = Math.ceil(target / 100);

      if (current < target) {
        counter.innerText = `${Math.min(current + increment, target)}${
          target > 999 ? "+" : ""
        }`;
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = `${target}${target > 999 ? "+" : ""}`;
      }
    };
    updateCounter();
  });
});

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
