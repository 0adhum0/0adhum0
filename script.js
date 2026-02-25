const offers = [
  {
    title: 'Vintage Ledersessel',
    category: 'Möbel',
    city: 'Hamburg',
    price: 120,
    condition: 'Guter Zustand',
    emoji: '🪑',
    color: '#faedd7'
  },
  {
    title: 'Rennrad 28 Zoll',
    category: 'Sport',
    city: 'Köln',
    price: 340,
    condition: 'Sehr gut',
    emoji: '🚴',
    color: '#d7f5ed'
  },
  {
    title: 'Denim Jacke Oversize',
    category: 'Mode',
    city: 'Berlin',
    price: 28,
    condition: 'Wie neu',
    emoji: '🧥',
    color: '#e6ebff'
  },
  {
    title: 'Nintendo Switch + Spiele',
    category: 'Technik',
    city: 'München',
    price: 210,
    condition: 'Guter Zustand',
    emoji: '🎮',
    color: '#ffe6e8'
  },
  {
    title: 'Massivholz Esstisch',
    category: 'Möbel',
    city: 'Leipzig',
    price: 260,
    condition: 'Gebraucht',
    emoji: '🪵',
    color: '#f4f1df'
  },
  {
    title: 'Apple Watch SE',
    category: 'Technik',
    city: 'Frankfurt',
    price: 145,
    condition: 'Sehr gut',
    emoji: '⌚',
    color: '#e1ecff'
  }
];

const grid = document.getElementById('listing-grid');
const count = document.getElementById('results-count');
const form = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');

function formatPrice(value) {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value);
}

function renderCards(items) {
  if (items.length === 0) {
    grid.innerHTML = '<p class="empty">Keine Treffer gefunden. Versuche einen anderen Suchbegriff.</p>';
    count.textContent = '0 Ergebnisse';
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <div class="card-image" style="background:${item.color}">${item.emoji}</div>
        <div class="card-body">
          <span class="badge">${item.category}</span>
          <h4>${item.title}</h4>
          <p class="meta">${item.city} · ${item.condition}</p>
          <p class="price">${formatPrice(item.price)}</p>
        </div>
      </article>
    `
    )
    .join('');

  count.textContent = `${items.length} Ergebnis${items.length > 1 ? 'se' : ''}`;
}

function applyFilters() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = offers.filter((item) => {
    const termMatch =
      item.title.toLowerCase().includes(term) || item.city.toLowerCase().includes(term);
    const categoryMatch = category === 'all' || item.category === category;
    return termMatch && categoryMatch;
  });

  renderCards(filtered);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  applyFilters();
});

categoryFilter.addEventListener('change', applyFilters);

renderCards(offers);
