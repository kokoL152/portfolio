// Sticky nav background once the page has scrolled past the top.
const nav = document.getElementById('site-nav');
if (nav) {
  const setNavState = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  setNavState();
  window.addEventListener('scroll', setNavState, { passive: true });
}

// Scroll-reveal for sections/cards.
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Only show the Dimini demo video player once the file actually exists;
// otherwise keep the "coming soon" placeholder visible.
const diminiFrame = document.getElementById('dimini-video-slot');
const diminiVideo = diminiFrame ? diminiFrame.querySelector('video') : null;
if (diminiFrame && diminiVideo) {
  diminiVideo.addEventListener('loadedmetadata', () => {
    diminiFrame.classList.add('has-video');
  });
  diminiVideo.addEventListener('error', () => {
    diminiFrame.classList.remove('has-video');
  }, true);
  diminiVideo.load();
}
