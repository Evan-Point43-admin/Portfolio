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

// Contact form: send to Formspree in the background and show a thank-you
// message on the page. Without JavaScript the form still works: it posts
// normally and Formspree shows its own thank-you page.
const form = document.getElementById('contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const success = document.querySelector('.form-success');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = 'Sending...';
    status.textContent = '';
    status.classList.remove('is-error');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Request failed');
      form.reset();
      form.hidden = true;
      success.hidden = false;
      success.setAttribute('tabindex', '-1');
      success.focus();
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = 'Sorry, something went wrong. Please try again or email evand@point43.io.';
      button.disabled = false;
      button.textContent = 'Send';
    }
  });
}
