// Once-only fade/slide-in for resource cards that opt in with `data-card-enter`.
// Stagger is 70ms within each Intersection Observer callback batch.

const cards = document.querySelectorAll<HTMLElement>('[data-card-enter]');

if (cards.length > 0) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cards.forEach((card) => card.classList.add('is-in'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        visible.forEach((entry, index) => {
          const card = entry.target as HTMLElement;
          card.style.setProperty('--enter-delay', `${index * 70}ms`);
          card.classList.add('is-in');
          observer.unobserve(card);
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.08 },
    );

    cards.forEach((card) => observer.observe(card));
  }
}
