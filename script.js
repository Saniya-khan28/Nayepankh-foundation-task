// DARK MODE
const darkBtn = document.getElementById('darkBtn');
darkBtn.addEventListener('click', function() {
  document.body.classList.toggle('dark');
  darkBtn.textContent = 
    document.body.classList.contains('dark') 
    ? '☀️' : '🌙';
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(
      this.getAttribute('href'))
    .scrollIntoView({ behavior: 'smooth' });
  });
});

// COUNTER ANIMATION
function animateCounter(element, target) {
  let count = 0;
  const speed = target / 80;
  const timer = setInterval(() => {
    count += speed;
    if (count >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = 
        Math.floor(count) + '+';
    }
  }, 20);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const cards = document.querySelectorAll(
          '.stat-card h3');
        const targets = [200000, 50, 500, 10];
        cards.forEach((card, i) => {
          animateCounter(card, targets[i]);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.5 }
);

const stats = document.querySelector('.stats');
if (stats) observer.observe(stats);

// FORM VALIDATION
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.setAttribute('type', 'button');
  sendBtn.addEventListener('click', function() {
    const form = document.querySelector(
      '.contact-form');
    const name = form.querySelector(
      'input[type="text"]').value;
    const email = form.querySelector(
      'input[type="email"]').value;
    const message = form.querySelector(
      'textarea').value;

    if (!name || !email || !message) {
      alert('Please fill all fields!');
      return;
    }
    if (!email.includes('@')) {
      alert('Please enter valid email!');
      return;
    }

    sendBtn.textContent = 'Message Sent! ✓';
    sendBtn.style.background = '#4CAF50';
    sendBtn.style.color = '#FFFFFF';

    form.querySelector(
      'input[type="text"]').value = '';
    form.querySelector(
      'input[type="email"]').value = '';
    form.querySelector('textarea').value = '';

    setTimeout(() => {
      sendBtn.textContent = 'Send Message';
      sendBtn.style.background = '';
      sendBtn.style.color = '';
    }, 3000);
  });
}

// SCROLL REVEAL
const reveals = document.querySelectorAll(
  '.program-card, .stat-card, .about-content');

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 
          'translateY(0)';
      }
    });
  }, { threshold: 0.1 }
);

reveals.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 
    'opacity 0.6s ease, transform 0.6s ease';
  revealObs.observe(el);
});