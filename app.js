// Globalna baza wczytana z pliku miejsca.json
let placesData = [];

// INICJALIZACJA APLIKACJI
document.addEventListener('DOMContentLoaded', async () => {
  await loadPlaces();
  setupEventListeners();

  // Obsługa routingu URL przy pierwszym wejściu oraz przy klikaniu Wstecz / Dalej
  window.addEventListener('hashchange', handleRouting);
  handleRouting();
});

// WCZYTYWANIE DANYCH Z PLIKU JSON
async function loadPlaces() {
  try {
    const response = await fetch('miejsca.json');
    if (!response.ok) throw new Error('Błąd ładowania pliku miejsca.json');
    placesData = await response.json();
    populateFormSelect(placesData);
  } catch (error) {
    console.error('Błąd:', error);
    document.getElementById('catalog-count').textContent =
      'Nie udało się wczytać bazy miejsc. Uruchom przez Live Server!';
  }
}

// ROUTER APLIKACJI (Obsługa adresów URL, F5 i przycisku Wstecz)
function handleRouting() {
  const hash = window.location.hash || '#start';

  // 1. Schowaj wszystkie ekrany
  document.querySelectorAll('.screen-view').forEach((screen) => {
    screen.classList.remove('active');
  });

  // 2. Odznacz menu
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.remove('active');
  });

  // 3. Rozpoznaj trasę
  if (hash.startsWith('#szczegoly')) {
    // Ekran szczegółów z parametrem ID (np. #szczegoly?id=6)
    const urlParams = new URLSearchParams(hash.split('?')[1]);
    const placeId = parseInt(urlParams.get('id'), 10);
    renderPlaceDetails(placeId);
    showScreen('screen-szczegoly');
    highlightNav('nav-lista');
  } else if (hash === '#lista') {
    renderPlacesList(placesData);
    showScreen('screen-lista');
    highlightNav('nav-lista');
  } else if (hash.startsWith('#formularz')) {
    showScreen('screen-formularz');
    highlightNav('nav-formularz');

    // Obsługa automatycznego uzupełniania sali po przejściu z widoku szczegółów
    const urlParams = new URLSearchParams(hash.split('?')[1]);
    const preselectedId = urlParams.get('id');
    if (preselectedId) {
      document.getElementById('form-place-select').value = preselectedId;
    }
  } else {
    // Domyślnie ekran startowy
    showScreen('screen-start');
    highlightNav('nav-start');
  }

  // Przewiń widok na górę
  window.scrollTo(0, 0);
}

function showScreen(screenId) {
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');
}

function highlightNav(navId) {
  const targetNav = document.getElementById(navId);
  if (targetNav) targetNav.classList.add('active');
}

// RENDEROWANIE LISTY SAL (Z uwzględnieniem braku zdjęcia i długiego tytułu)
function renderPlacesList(items) {
  const container = document.getElementById('places-list-container');
  const countEl = document.getElementById('catalog-count');

  container.innerHTML = '';
  countEl.textContent = `Wyświetlono ${items.length} z ${placesData.length} pomieszczeń`;

  if (items.length === 0) {
    container.innerHTML =
      '<p>Nie znaleziono pomieszczeń spełniających wybrane kryteria.</p>';
    return;
  }

  items.forEach((place) => {
    const card = document.createElement('div');
    card.className = 'place-card';

    // Obsługa przypadku brzegowego: brak zdjęcia
    const thumbHtml = place.zdjecie
      ? `<img src="${place.zdjecie}" alt="${place.nazwa}" loading="lazy">`
      : `<div class="no-photo-badge"><span>📷</span>Brak zdjęcia obiektu</div>`;

    card.innerHTML = `
      <div class="place-card-thumb">
        ${thumbHtml}
      </div>
      <div class="place-card-body">
        <span class="place-badge">${place.kategoria}</span>
        <h3 class="place-card-title">${place.nazwa}</h3>
        <p class="place-info-line">📍 <strong>Lokalizacja:</strong> ${place.budynek}, ${place.pietro}</p>
        <p class="place-info-line">⏰ <strong>Godziny:</strong> ${place.godziny}</p>
        <p class="place-info-line">💳 <strong>Koszt wstępu:</strong> ${place.oplata === 0 ? 'Bezpłatny (0 zł)' : place.oplata + ' zł'}</p>
        <div class="place-card-action">
          <a href="#szczegoly?id=${place.id}" class="btn btn-primary btn-block">Zobacz trasę i szczegóły ›</a>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// RENDEROWANIE SZCZEGÓŁÓW PO ID (Kluczowy test prowadzącej przy F5!)
function renderPlaceDetails(id) {
  const container = document.getElementById('place-detail-container');
  const badgeId = document.getElementById('details-badge-id');
  const place = placesData.find((p) => p.id === id);

  if (!place) {
    badgeId.textContent = 'Nie znaleziono';
    container.innerHTML = `
      <h2>Nie znaleziono pomieszczenia</h2>
      <p>Pomieszczenie o podanym ID (${id}) nie istnieje w bazie.</p>
      <br />
      <a href="#lista" class="btn btn-secondary">Wróć do listy</a>
    `;
    return;
  }

  badgeId.textContent = `ID w bazie: ${place.id}`;

  const imageBlock = place.zdjecie
    ? `<div class="place-card-thumb" style="height: 260px; border-radius: var(--radius); margin-bottom: 20px;">
         <img src="${place.zdjecie}" alt="${place.nazwa}">
       </div>`
    : `<div class="no-photo-badge" style="padding: 24px; background: #f1f5f9; border-radius: var(--radius); margin-bottom: 20px;">
         📷 <strong>Brak fotografii dla tego obiektu w bazie</strong> (sprawdzenie obsługi pustych grafik)
       </div>`;

  container.innerHTML = `
    ${imageBlock}
    <span class="place-badge">${place.kategoria}</span>
    <h1 class="detail-title">${place.nazwa}</h1>
    <p style="color: var(--text-muted); margin-bottom: 20px;">${place.rodzaj}</p>

    <div class="detail-meta-grid">
      <div class="detail-meta-item">
        <strong>Budynek i piętro</strong>
        <span>${place.budynek} · ${place.pietro}</span>
      </div>
      <div class="detail-meta-item">
        <strong>Godziny dostępności</strong>
        <span>${place.godziny}</span>
      </div>
      <div class="detail-meta-item">
        <strong>Opłata / Rezerwacja</strong>
        <span>${place.oplata === 0 ? 'Bezpłatne (0 zł)' : place.oplata + ' zł'}</span>
      </div>
    </div>

    <h3 class="detail-section-title">♿ Dostępność architektoniczna</h3>
    <div class="accessibility-box">
      <p>${place.dostepnosc}</p>
    </div>

    <h3 class="detail-section-title">🗺️ Dokładny opis dojścia od wejścia głównego</h3>
    <p style="margin-bottom: 24px;">${place.opis}</p>

    <div class="form-actions-bar">
      <a href="#formularz?id=${place.id}" class="btn btn-primary">⚠️ Zgłoś problem z tą salą</a>
      <a href="#lista" class="btn btn-secondary">‹ Powrót do listy</a>
    </div>
  `;
}

// UZUPEŁNIANIE LISTY ROZWIJANEJ W FORMULARZU
function populateFormSelect(places) {
  const select = document.getElementById('form-place-select');
  places.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `${p.nazwa} (${p.budynek})`;
    select.appendChild(opt);
  });
}

// FILTROWANIE DANYCH
function setupEventListeners() {
  const filterInput = document.getElementById('catalog-filter-input');
  const categorySelect = document.getElementById('catalog-category-select');

  function applyFilters() {
    const query = filterInput.value.toLowerCase().trim();
    const cat = categorySelect.value;

    const filtered = placesData.filter((item) => {
      const matchesQuery =
        item.nazwa.toLowerCase().includes(query) ||
        item.budynek.toLowerCase().includes(query) ||
        item.opis.toLowerCase().includes(query);
      const matchesCat = cat === 'all' || item.kategoria === cat;
      return matchesQuery && matchesCat;
    });

    renderPlacesList(filtered);
  }

  filterInput.addEventListener('input', applyFilters);
  categorySelect.addEventListener('change', applyFilters);

  // Wyszukiwarka na ekranie startowym
  document.getElementById('start-search-btn').addEventListener('click', () => {
    const query = document.getElementById('start-search-input').value.trim();
    window.location.hash = '#lista';
    setTimeout(() => {
      const input = document.getElementById('catalog-filter-input');
      input.value = query;
      input.dispatchEvent(new Event('input'));
    }, 50);
  });
}

function filterByQuickCategory(cat) {
  setTimeout(() => {
    const select = document.getElementById('catalog-category-select');
    if (select) {
      select.value = cat;
      select.dispatchEvent(new Event('change'));
    }
  }, 50);
}

// ZAPIS FORMULARZA (Komunikat sukcesu)
function submitForm() {
  alert('Dziękujemy! Zgłoszenie zostało pomyślnie zarejestrowane w systemie testowym.');
  window.location.hash = '#start';
}
