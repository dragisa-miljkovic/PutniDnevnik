const API_BASE = 'http://localhost:5000';

const offersList = document.querySelector('#offersList');
const detailsPanel = document.querySelector('#detailsPanel');
const applicationsList = document.querySelector('#applicationsList');
const studentIdInput = document.querySelector('#studentIdInput');
const studentStatus = document.querySelector('#studentStatus');
const toast = document.querySelector('#toast');

let selectedOffer = null;

function studentId() {
  return localStorage.getItem('studentId') || '';
}

function setToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  window.setTimeout(() => {
    toast.className = 'toast';
  }, 3500);
}

function formatDate(value) {
  if (!value) return 'Није наведено';
  return new Intl.DateTimeFormat('sr-RS').format(new Date(value));
}

function splitList(value) {
  if (!value) return [];
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function formObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (response.status === 204) return null;

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'Захтев није успео');
  }

  return data;
}

function updateStudentStatus() {
  const id = studentId();
  studentIdInput.value = id;
  studentStatus.textContent = id ? `Сачуван ID студента: ${id}` : 'ID студента није сачуван.';
}

function offerBadge(offer) {
  const remote = offer.radNaDaljinu ? 'Рад на даљину' : offer.lokacija || 'Локација није наведена';
  return `${offer.tip} · ${remote}`;
}

function renderOffers(offers) {
  if (!offers.length) {
    offersList.innerHTML = '<p class="empty">Нема понуда за изабране филтере.</p>';
    return;
  }

  offersList.innerHTML = offers.map((offer) => `
    <article class="offer-card" data-id="${offer._id}">
      <div class="card-topline">
        <span>${offerBadge(offer)}</span>
        <span class="status">${offer.status}</span>
      </div>
      <h3>${offer.naslov}</h3>
      <p>${offer.opis}</p>
      <div class="skills">
        ${(offer.potrebneVestine || []).map((skill) => `<span>${skill}</span>`).join('')}
      </div>
      <footer>
        <span>${offer.kompanija?.ime || 'Компанија'}</span>
        <span>Рок: ${formatDate(offer.rokZaPrijavu)}</span>
      </footer>
    </article>
  `).join('');

  document.querySelectorAll('.offer-card').forEach((card) => {
    card.addEventListener('click', () => loadOfferDetails(card.dataset.id));
  });
}

async function loadOffers(filters = {}) {
  const params = new URLSearchParams({ status: 'otvorena', limit: '50' });

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const data = await api(`/api/ponude?${params.toString()}`);
  renderOffers(data.podaci || []);
}

function renderOfferDetails(offer) {
  selectedOffer = offer;
  detailsPanel.innerHTML = `
    <p class="section-label">Детаљи понуде</p>
    <h2>${offer.naslov}</h2>
    <p>${offer.opis}</p>

    <dl class="details-list">
      <div><dt>Компанија</dt><dd>${offer.kompanija?.ime || 'Није наведена'}</dd></div>
      <div><dt>Тип</dt><dd>${offer.tip}</dd></div>
      <div><dt>Локација</dt><dd>${offer.radNaDaljinu ? 'Рад на даљину' : offer.lokacija || 'Није наведена'}</dd></div>
      <div><dt>Број места</dt><dd>${offer.brojMesta}</dd></div>
      <div><dt>Рок</dt><dd>${formatDate(offer.rokZaPrijavu)}</dd></div>
    </dl>

    <div class="skills detail-skills">
      ${(offer.potrebneVestine || []).map((skill) => `<span>${skill}</span>`).join('')}
    </div>

    <form id="applyForm" class="apply-form">
      <label>
        Мотивационо писмо
        <textarea name="motivacionoPismo" placeholder="Укратко објасни зашто желиш ову праксу..." required></textarea>
      </label>
      <button>Пријави се на понуду</button>
    </form>
  `;

  document.querySelector('#applyForm').addEventListener('submit', submitApplication);
}

async function loadOfferDetails(id) {
  try {
    const data = await api(`/api/ponude/${id}`);
    renderOfferDetails(data.podaci);
  } catch (error) {
    setToast(error.message, 'error');
  }
}

async function submitApplication(event) {
  event.preventDefault();

  const id = studentId();
  if (!id) {
    setToast('Прво унеси ID студента.', 'error');
    return;
  }

  if (!selectedOffer) return;

  const body = {
    student: id,
    ponuda: selectedOffer._id,
    motivacionoPismo: formObject(event.currentTarget).motivacionoPismo,
  };

  try {
    await api('/api/prijave', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    setToast('Пријава је успешно послата.');
    event.currentTarget.reset();
    loadMyApplications();
  } catch (error) {
    setToast(error.message, 'error');
  }
}

function renderApplications(applications) {
  if (!applications.length) {
    applicationsList.innerHTML = '<p class="empty">Још нема пријава за овог студента.</p>';
    return;
  }

  applicationsList.innerHTML = applications.map((application) => `
    <article class="application-item">
      <div>
        <h3>${application.ponuda?.naslov || 'Понуда'}</h3>
        <p>${application.ponuda?.kompanija?.ime || 'Компанија'} · ${formatDate(application.createdAt)}</p>
        <small>ID пријаве: ${application._id}</small>
      </div>
      <span class="application-status">${application.status}</span>
    </article>
  `).join('');
}

async function loadMyApplications() {
  const id = studentId();
  if (!id) {
    applicationsList.innerHTML = '<p class="empty">Унеси ID студента да би видео своје пријаве.</p>';
    return;
  }

  try {
    const data = await api(`/api/prijave?student=${id}`);
    renderApplications(data.podaci || []);
  } catch (error) {
    setToast(error.message, 'error');
  }
}

document.querySelector('#studentIdentityForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const value = studentIdInput.value.trim();
  localStorage.setItem('studentId', value);
  updateStudentStatus();
  loadMyApplications();
  setToast('ID студента је сачуван.');
});

document.querySelector('#filterForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const filters = formObject(event.currentTarget);
  loadOffers(filters).catch((error) => setToast(error.message, 'error'));
});

document.querySelector('#loadMyApplicationsBtn').addEventListener('click', loadMyApplications);

document.querySelector('#reportForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const body = formObject(event.currentTarget);
  body.ocena = Number(body.ocena);
  body.nauceneTehnologije = splitList(body.nauceneTehnologije);

  try {
    await api('/api/izvestaji', {
      method: 'POST',
      body: JSON.stringify(body),
    });
    setToast('Извештај је успешно послат.');
    event.currentTarget.reset();
  } catch (error) {
    setToast(error.message, 'error');
  }
});

updateStudentStatus();
loadOffers().catch((error) => setToast(error.message, 'error'));
loadMyApplications();
