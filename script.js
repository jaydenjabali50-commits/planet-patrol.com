const pledgeButton = document.querySelector('.pledge-form button');
const nameInput = document.getElementById('nameInput');
const count = document.getElementById('count');
const thanks = document.getElementById('thanks');

let pledgeCount = 3;

function makePledge() {
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    return;
  }

  pledgeCount += 1;
  count.textContent = pledgeCount;
  thanks.textContent = `Thank you, ${name}! 🌍 Welcome to Planet Patrol!`;
  nameInput.value = '';
}

pledgeButton.addEventListener('click', makePledge);
nameInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    makePledge();
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
