// Slider logic for Tatib section
function showTatibSlide(idx) {
  const slides = document.querySelectorAll('#tatib .slide');
  slides.forEach((slide, i) => {
    slide.classList.remove('active', 'left', 'right');
    if (i === idx) {
      slide.classList.add('active');
    } else if (i < idx) {
      slide.classList.add('left');
    } else {
      slide.classList.add('right');
    }
  });
}

// Otomatis slider untuk section tatib
let tatibCurrent = 0;
let tatibAutoInterval = null;
function startTatibAutoSlider() {
  const slides = document.querySelectorAll('#tatib .slide');
  if (slides.length < 2) return;
  if (tatibAutoInterval) clearInterval(tatibAutoInterval);
  tatibAutoInterval = setInterval(() => {
    tatibCurrent = (tatibCurrent + 1) % slides.length;
    showTatibSlide(tatibCurrent);
  }, 6000);
}
document.addEventListener('DOMContentLoaded', function() {
  startTatibAutoSlider();
  // Jika tombol manual diklik, reset interval
  document.querySelectorAll('.slider-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const slides = document.querySelectorAll('#tatib .slide');
      if (btn.classList.contains('left')) tatibCurrent = 0;
      else tatibCurrent = 1;
      showTatibSlide(tatibCurrent);
      startTatibAutoSlider();
    });
  });
});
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
