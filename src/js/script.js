// Шлях до файлу з даними (відносно index.html)
const DATA_URL = 'data.json';

// Завдання 2: завантаження даних через AJAX (Fetch API)
function loadData(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Помилка завантаження: ${response.status}`);
    }
    return response.json(); // розбір JSON в об'єкт
  });
}

// Службове повідомлення про помилку
function showError(message) {
  const box = document.getElementById('dataError');
  if (!box) return;

  box.textContent = message;
  box.classList.remove('d-none');
}

// Запис тексту в елемент (без HTML)
function setText(elementId, text) {
  const element = document.getElementById(elementId);
  if (!element) return;
  element.textContent = text;
}

// Завдання 3: повне ім'я з полів firstName і lastName
function setPersonName(elementId, person) {
  setText(elementId, `${person.firstName} ${person.lastName}`);
}

// Генерація розмітки з масиву
function renderExperience(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ''; // очищення перед вставкою

  const markup = items
    .map(({ title, period, company, text }) => `
      <article class="job-item">
        <div class="d-flex justify-content-between align-items-center">
          <h3>${title}</h3>
          <span class="job-item__period">${period}</span>
        </div>
        <p class="job-item__company">${company}</p>
        <p class="job-item__text">${text}</p>
      </article>`)
    .join('');

  container.insertAdjacentHTML('beforeend', markup);
}

function renderSkills(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = ''; // очищення перед вставкою

  const markup = items
    .map(({ name, level }) => `
      <div class="skill-item col-6 d-flex align-items-center">
        <span class="skill-name">${name}</span>
        <div class="skill-track"><div class="skill-bar-fill skill-${level}"></div></div>
      </div>`)
    .join('');

  container.insertAdjacentHTML('beforeend', markup);
}

// Згортання/розгортання блоків (ЛР4)
function toggleSection(arrow) {
  const body = document.getElementById(arrow.dataset.target);
  if (!body) return;

  const isHidden = body.classList.toggle('is-hidden');
  arrow.classList.toggle('is-flipped', isHidden);
  arrow.setAttribute('aria-expanded', String(!isHidden));
}

function initToggles() {
  document.querySelectorAll('.toggle-arrow').forEach((arrow) => {
    arrow.addEventListener('click', () => toggleSection(arrow));
  });
}

// Запуск після завантаження документа
document.addEventListener('DOMContentLoaded', () => {
  initToggles();

  loadData(DATA_URL)
    .then((data) => {
      setPersonName('personName', data.person);
      setText('personTitle', data.person.title);
      renderExperience('experience-list', data.jobs);
      renderSkills('skills-list', data.skills);
    })
    .catch((error) => {
      console.error(error);
      showError('Не вдалося завантажити дані. Запустіть сторінку через локальний сервер.');
    });
});