const menuButton = document.querySelector('.menu-button');
const mobileNav = document.querySelector('.mobile-nav');

menuButton.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

mobileNav.addEventListener('click', (event) => {
  if (event.target.matches('a')) {
    mobileNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

const schedules = {
  morning: [
    ['10:00', '市集開場 · Morning Gathering', '戶外草地'],
    ['11:00', '手作陶杯工作坊', '森林工作室'],
    ['12:30', '在地食材午間分享', '山谷餐桌']
  ],
  afternoon: [
    ['13:30', '植物染體驗課', '森林工作室'],
    ['15:00', '創作人對談：慢下來的生活', '戶外講堂'],
    ['16:30', '市集 Closing Talk', '戶外草地']
  ]
};

const scheduleList = document.querySelector('#schedule-list');

function renderSchedule(period) {
  scheduleList.innerHTML = schedules[period].map(([time, name, place]) => `
    <article class="schedule-item">
      <time class="schedule-time">${time}</time>
      <h3 class="schedule-name">${name}</h3>
      <p class="schedule-place">${place}</p>
    </article>
  `).join('');
}

renderSchedule('morning');

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderSchedule(tab.dataset.period);
  });
});

function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 9, 24, 10, 0, 0);
  if (now > target) target = new Date(now.getFullYear() + 1, 9, 24, 10, 0, 0);

  const distance = target - now;
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);

  document.querySelector('#days').textContent = String(days).padStart(2, '0');
  document.querySelector('#hours').textContent = String(hours).padStart(2, '0');
  document.querySelector('#minutes').textContent = String(minutes).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 60000);

const dialog = document.querySelector('.rsvp-dialog');
const rsvpForm = document.querySelector('#rsvp-form');
const successMessage = document.querySelector('.success-message');

document.querySelectorAll('[data-open-rsvp]').forEach((button) => {
  button.addEventListener('click', () => {
    rsvpForm.hidden = false;
    successMessage.hidden = true;
    dialog.showModal();
  });
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const formError = rsvpForm.querySelector('.form-error');

rsvpForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!rsvpForm.checkValidity()) {
    rsvpForm.querySelector(':invalid')?.focus();
    formError.hidden = false;
    return;
  }

  formError.hidden = true;
  rsvpForm.hidden = true;
  successMessage.hidden = false;
});

rsvpForm.addEventListener('input', () => {
  if (rsvpForm.checkValidity()) formError.hidden = true;
});
