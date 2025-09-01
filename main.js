// Slider logic for Tatib section
function showTatibSlide(idx) {
  const slides = document.querySelectorAll("#tatib .slide");
  slides.forEach((slide, i) => {
    slide.classList.remove("active", "left", "right");
    if (i === idx) {
      slide.classList.add("active");
    } else if (i < idx) {
      slide.classList.add("left");
    } else {
      slide.classList.add("right");
    }
  });
}

// Otomatis slider untuk section tatib
let tatibCurrent = 0;
let tatibAutoInterval = null;
function startTatibAutoSlider() {
  const slides = document.querySelectorAll("#tatib .slide");
  if (slides.length < 2) return;
  if (tatibAutoInterval) clearInterval(tatibAutoInterval);
  tatibAutoInterval = setInterval(() => {
    tatibCurrent = (tatibCurrent + 1) % slides.length;
    showTatibSlide(tatibCurrent);
  }, 6000);
}
document.addEventListener("DOMContentLoaded", function () {
  startTatibAutoSlider();
  // Jika tombol manual diklik, reset interval
  document.querySelectorAll(".slider-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const slides = document.querySelectorAll("#tatib .slide");
      if (btn.classList.contains("left")) tatibCurrent = 0;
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
document.addEventListener("DOMContentLoaded", function () {
  const partner = document.querySelector(".partner");
  if (!partner) return;

  // Duplicate items for infinite effect
  const items = Array.from(partner.children);
  const track = document.createElement("div");
  track.className = "partner-track";
  items.forEach((item) => track.appendChild(item.cloneNode(true)));
  items.forEach((item) => track.appendChild(item.cloneNode(true)));
  partner.innerHTML = "";
  partner.appendChild(track);

  // Drag to scroll
  let isDown = false;
  let startX;
  let scrollLeft;
  partner.addEventListener("mousedown", (e) => {
    isDown = true;
    partner.classList.add("active");
    startX = e.pageX - partner.offsetLeft;
    scrollLeft = track.offsetLeft;
    track.style.animationPlayState = "paused";
  });
  partner.addEventListener("mouseleave", () => {
    isDown = false;
    partner.classList.remove("active");
    track.style.animationPlayState = "";
  });
  partner.addEventListener("mouseup", () => {
    isDown = false;
    partner.classList.remove("active");
    track.style.animationPlayState = "";
  });
  partner.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - partner.offsetLeft;
    const walk = x - startX;
    track.style.transform = `translateX(${walk}px)`;
  });

  // Pause animation on hover
  partner.addEventListener("mouseenter", () => {
    track.style.animationPlayState = "paused";
  });
  partner.addEventListener("mouseleave", () => {
    track.style.animationPlayState = "";
  });
});
document.addEventListener("DOMContentLoaded", function () {
  // Animasi fade-in untuk semua elemen dengan class 'fade-in'
  const faders = document.querySelectorAll('.fade-in');
  const options = {
    threshold: 0.15
  };
  const observer = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  faders.forEach(el => observer.observe(el));
});
