const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const reviewCards = Array.from(document.querySelectorAll('.review-card'));
const statNumbers = Array.from(document.querySelectorAll('[data-count]'));
const newsletterForm = document.getElementById('newsletter-form');
const formMessage = document.getElementById('form-message');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

let index = 0;

function showReviewCard() {
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle('active', cardIndex === index);
  });
  index = (index + 1) % reviewCards.length;
}

if (reviewCards.length) {
  showReviewCard();
  setInterval(showReviewCard, 4000);
}

function animateStats() {
  statNumbers.forEach((item) => {
    const target = Number(item.dataset.count);
    const suffix = target === 97 ? '%' : target >= 1000 ? '+' : '';
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));

    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      item.textContent = `${current}${suffix}`;
    }, 35);
  });
}

window.addEventListener('scroll', () => {
  const statsSection = document.querySelector('.stats-section');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 120) {
    animateStats();
    window.removeEventListener('scroll', arguments.callee);
  }
});

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = document.getElementById('email');
    if (emailInput.value.trim()) {
      formMessage.textContent = '구독 신청이 완료되었습니다. 감사합니다!';
      emailInput.value = '';
    }
  });
}
