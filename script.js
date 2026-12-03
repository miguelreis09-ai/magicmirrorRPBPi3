// Relógio demonstrativo e pequenas interações do site.
const clock = document.getElementById('liveClock');
const dateLabel = document.getElementById('liveDate');

function updateClock() {
  const now = new Date();
  clock.textContent = new Intl.DateTimeFormat('pt-PT', {
    hour: '2-digit', minute: '2-digit', hour12: false
  }).format(now);
  dateLabel.textContent = new Intl.DateTimeFormat('pt-PT', {
    weekday: 'long', day: 'numeric', month: 'long'
  }).format(now).toLocaleUpperCase('pt-PT');
}
updateClock();
setInterval(updateClock, 1000);

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy.replace(/\\n/g, '\n'));
      button.textContent = 'Copiado!';
    } catch (error) {
      button.textContent = 'Não foi possível copiar';
    }
    setTimeout(() => button.textContent = original, 1800);
  });
});
