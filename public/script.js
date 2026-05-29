// ── ABOUT SECTION PHOTO SLIDER ──
let currentAboutSlide = 0;
const aboutSlides = document.querySelectorAll('.about-slide');
const aboutDots = document.querySelectorAll('.about-dot');
const totalAboutSlides = aboutSlides.length;

function goToAboutSlide(index) {
  currentAboutSlide = index;
  aboutSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  aboutDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function nextAboutSlide() {
  currentAboutSlide = (currentAboutSlide + 1) % totalAboutSlides;
  goToAboutSlide(currentAboutSlide);
}

setInterval(nextAboutSlide, 3000);

// ── FLYER SLIDESHOW ──
let currentFlyerSlide = 0;
const flyerSlides = document.querySelectorAll('.flyer-slide');
const flyerDots = document.querySelectorAll('.flyer-dot');
const totalFlyerSlides = flyerSlides.length;
let flyerInterval;
let flyerPaused = false;

function goToFlyerSlide(index) {
  currentFlyerSlide = index;
  flyerSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  flyerDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function nextFlyerSlide() {
  currentFlyerSlide = (currentFlyerSlide + 1) % totalFlyerSlides;
  goToFlyerSlide(currentFlyerSlide);
}

function prevFlyerSlide() {
  currentFlyerSlide = (currentFlyerSlide - 1 + totalFlyerSlides) % totalFlyerSlides;
  goToFlyerSlide(currentFlyerSlide);
}

function startFlyerSlideshow() {
  flyerInterval = setInterval(nextFlyerSlide, 3000);
}

function stopFlyerSlideshow() {
  clearInterval(flyerInterval);
}

startFlyerSlideshow();

const flyerSlideshowEl = document.querySelector('.flyer-slideshow');
if(flyerSlideshowEl){
  flyerSlideshowEl.addEventListener('mouseenter', () => { flyerPaused = true; stopFlyerSlideshow(); });
  flyerSlideshowEl.addEventListener('mouseleave', () => { flyerPaused = false; startFlyerSlideshow(); });
}

// ── REVIEWS SLIDER ──
let currentReviewSlide = 0;
const reviewSlides = document.querySelectorAll('.review-slide');
const reviewDots = document.querySelectorAll('.review-dot');
const totalReviewSlides = reviewSlides.length;

function goToReviewSlide(index) {
  currentReviewSlide = index;
  reviewSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  reviewDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function nextReviewSlide() {
  currentReviewSlide = (currentReviewSlide + 1) % totalReviewSlides;
  goToReviewSlide(currentReviewSlide);
}

setInterval(nextReviewSlide, 3000);