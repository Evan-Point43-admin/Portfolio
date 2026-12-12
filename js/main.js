// Small enhancements shared by every page.

// Respect visitors who ask their device for less motion:
// stop the background video and leave the still poster image showing.
const heroVideo = document.querySelector('.hero-video');
if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  heroVideo.removeAttribute('autoplay');
  heroVideo.pause();
}

// Keep the copyright year in the footer current.
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
