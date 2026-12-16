// Align the visible edges of the two lines, excluding the font's side bearings.
const heroName = document.querySelector('.hero-name');
if (heroName) {
  const pen = document.createElement('canvas').getContext('2d');
  const [jay, kim] = heroName.children;
  function alignName() {
    const type = getComputedStyle(heroName);
    pen.font = type.fontWeight + ' ' + type.fontSize + ' ' + type.fontFamily;
    const first = pen.measureText(jay.textContent);
    const last = pen.measureText(kim.textContent);
    const width = m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    if (!width(first) || !width(last)) return;
    jay.style.marginLeft = first.actualBoundingBoxLeft + 'px';
    kim.style.marginLeft = last.actualBoundingBoxLeft + 'px';
    // Distribute the difference across the two gaps without stretching the letters.
    jay.style.letterSpacing = (parseFloat(type.letterSpacing) + (width(last) - width(first)) / 2) + 'px';
  }
  if (pen) {
    alignName();
    document.fonts.ready.then(alignName);
    new ResizeObserver(alignName).observe(heroName);
  }
}

// =========================
// PROJECT CARD ANIMATION
// =========================

const cards = document.querySelectorAll('.project-card');

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0px)";

    }

  });

}, {
  threshold:0.05,
  rootMargin:"0px 0px 64px 0px"
});

cards.forEach((card) => {

  card.style.opacity = "0";
  card.style.transform = "translateY(60px)";
  card.style.transition =
  "0.65s cubic-bezier(.16,1,.3,1)";

  observer.observe(card);

});


// =========================
// IMAGE SLIDER
// =========================

const sliders = document.querySelectorAll('.image-slider');

sliders.forEach((slider) => {

  const slides = slider.querySelectorAll('.slider-image');

  // 이미지 1개면 실행 안 함
  if(slides.length <= 1) return;

  let currentSlide = 0;

  // 초기화
  slides.forEach((slide) => {
    slide.classList.remove('active');
  });

  slides[0].classList.add('active');

  setInterval(() => {

    slides[currentSlide].classList.remove('active');

    currentSlide++;

    if(currentSlide >= slides.length){
      currentSlide = 0;
    }

    slides[currentSlide].classList.add('active');

  }, 3200);

});
// =========================
// ABOUT MODAL
// =========================

const aboutButton =
document.getElementById('aboutButton');

const aboutOverlay =
document.getElementById('aboutOverlay');

const closeAbout =
document.getElementById('closeAbout');

// OPEN

aboutButton.addEventListener('click', () => {

  aboutOverlay.classList.add('active');

  document.body.style.overflow = 'hidden';

});

// CLOSE BUTTON

closeAbout.addEventListener('click', () => {

  aboutOverlay.classList.remove('active');

  document.body.style.overflow = 'auto';

});

// CLICK OUTSIDE

aboutOverlay.addEventListener('click', (e) => {

  if(e.target === aboutOverlay){

    aboutOverlay.classList.remove('active');

    document.body.style.overflow = 'auto';

  }

});