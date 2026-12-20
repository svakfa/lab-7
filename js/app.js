const buttons = document.querySelectorAll('[data-view]');

function setView(view) {
  document.body.classList.toggle('mobile', view === 'mobile');
  document.body.classList.toggle('desktop', view === 'desktop');
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset.view === view);
  }
}

function autoView() {
  setView(window.innerWidth < 768 ? 'mobile' : 'desktop');
}

for (const button of buttons) {
  button.addEventListener('click', () => setView(button.dataset.view));
}
window.addEventListener('resize', autoView);
autoView();
