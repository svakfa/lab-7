const buttons = document.querySelectorAll('[data-view]');
const burger = document.querySelector('#burger');
const menu = document.querySelector('#menu');

function toggleMenu(open) {
  burger.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
}

function setView(view) {
  document.body.className = view;
  document.body.style.setProperty('--scale', Math.min(1, window.innerWidth / 1024));
  for (const button of buttons) {
    button.setAttribute('aria-pressed', button.dataset.view === view);
  }
  toggleMenu(false);
}

function autoView() {
  setView(window.innerWidth < 768 ? 'mobile' : 'desktop');
}

buttons.forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => toggleMenu(false));
window.addEventListener('resize', autoView);
autoView();

const periods = document.querySelectorAll('.period button');
periods.forEach((button, index) => {
  button.addEventListener('click', () => {
    periods.forEach(item => item.setAttribute('aria-pressed', item === button));
    for (const price of document.querySelectorAll('.price')) {
      const rate = Number(price.dataset.prices.split(',')[index]);
      const value = document.createElement('b');
      value.textContent = rate.toLocaleString('ru-RU') + ' ₽';
      price.replaceChildren(value, ' / ' + ['день', 'нед.', 'мес.'][index]);
    }
  });
});

const dialog = document.querySelector('dialog');
const search = dialog.querySelector('input');
const results = document.querySelector('#results');

function openDialog(title, find = false) {
  dialog.querySelector('h2').textContent = title;
  search.hidden = !find;
  search.value = '';
  results.replaceChildren();
  dialog.showModal();
  if (find) search.focus();
}

function listCards(section) {
  results.replaceChildren();
  for (const card of section.querySelectorAll('article')) {
    if (!card.innerText.toLowerCase().includes(search.value.trim().toLowerCase())) continue;
    const link = document.createElement('button');
    link.textContent = card.querySelector('h3').textContent;
    const detail = document.createElement('small');
    detail.textContent = card.querySelector('.price, strong, time').textContent;
    link.append(detail);
    link.addEventListener('click', () => {
      dialog.close();
      card.scrollIntoView({block: 'center'});
      card.animate([{background: '#c6f4db'}, {background: '#fff'}], 1400);
    });
    results.append(link);
  }
  if (!results.childElementCount) results.textContent = 'Ничего не найдено';
}

document.querySelector('#find').addEventListener('click', () => {
  openDialog('Поиск', true);
  listCards(document);
});
search.addEventListener('input', () => listCards(document));
document.querySelectorAll('.more').forEach(button => button.addEventListener('click', () => {
  const section = button.closest('section');
  openDialog(section.querySelector('h2').textContent);
  listCards(section);
}));

function reserve(subject) {
  openDialog('Забронировать место');
  const message = document.createElement('p');
  message.textContent = subject + '. Укажите в письме дату, время и число гостей.';
  const link = document.createElement('a');
  link.href = 'mailto:info@sreda.example?subject=' + encodeURIComponent(subject);
  link.textContent = 'Написать в «Среду» →';
  results.append(message, link);
}
document.querySelector('#reserve').addEventListener('click', () => reserve('Бронирование в «Среде»'));
document.querySelectorAll('#plans article').forEach(card => {
  card.querySelector('button').addEventListener('click', () => {
    reserve(card.querySelector('h3').textContent + ' — ' + card.querySelector('.price').textContent);
  });
});
