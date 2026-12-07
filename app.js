const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}
const form = document.querySelector('#contact-form');
if (form) {
  const subjectFromLink = new URLSearchParams(window.location.search).get('subject');
  const messageField = form.elements.message;
  if (subjectFromLink && messageField) {
    messageField.value = `Hello, I’m interested in: ${subjectFromLink}. Please send me more information.`;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = subjectFromLink || 'Sweden Plus enquiry';
    const body = [`Name: ${data.get('name')}`, `Phone: ${data.get('phone')}`, `Email: ${data.get('email')}`, '', data.get('message')].join('\n');
    const status = document.querySelector('#form-message');
    status.textContent = 'Opening your email app. Review the enquiry and send it there.';
    window.location.href = `mailto:regnbage@hotmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
const gallery = document.querySelector('[data-slideshow]');
if (gallery) {
  const slides = [...gallery.querySelectorAll('.hero-slide')];
  const dots = [...gallery.querySelectorAll('.gallery-dots button')];
  const currentLabel = document.querySelector('#hero-current');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer;
  const showSlide = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === current);
      dot.setAttribute('aria-pressed', String(i === current));
    });
    if (currentLabel) currentLabel.textContent = String(current + 1).padStart(2, '0');
  };
  const stop = () => window.clearInterval(timer);
  const start = () => {
    stop();
    if (!reducedMotion && !document.hidden && !gallery.matches(':hover') && !gallery.contains(document.activeElement)) {
      timer = window.setInterval(() => showSlide(current + 1), 6500);
    }
  };
  dots.forEach((dot, i) => dot.addEventListener('click', () => { showSlide(i); start(); }));
  gallery.addEventListener('mouseenter', stop);
  gallery.addEventListener('mouseleave', start);
  gallery.addEventListener('focusin', stop);
  gallery.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', start);
  start();
}
