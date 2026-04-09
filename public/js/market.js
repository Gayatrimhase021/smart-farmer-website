// public/js/market.js

function renderTable(tableId, data) {
  const table = document.getElementById(tableId);
  if (!data.length) {
    table.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:2rem;color:#4a5c3f;">No data available for this filter.</td></tr>';
    return;
  }
  table.innerHTML = `
    <thead>
      <tr>
        <th>Commodity</th><th>Mandi</th>
        <th>Min (₹/qtl)</th><th>Modal (₹/qtl)</th>
        <th>Max (₹/qtl)</th><th>Change</th>
      </tr>
    </thead>
    <tbody>
      ${data.map(row => {
        const diff = row.modal - row.prev;
        const pct  = ((diff / row.prev) * 100).toFixed(1);
        const cls  = diff > 0 ? 'price-up trend-up' : diff < 0 ? 'price-down trend-down' : 'price-same';
        const sign = diff > 0 ? '+' : '';
        return `
          <tr>
            <td><strong>${row.name}</strong></td>
            <td style="color:#4a5c3f;font-size:0.82rem;">${row.mandi}</td>
            <td>₹${row.min.toLocaleString()}</td>
            <td><strong>₹${row.modal.toLocaleString()}</strong></td>
            <td>₹${row.max.toLocaleString()}</td>
            <td class="${cls}">${sign}${pct}%</td>
          </tr>`;
      }).join('')}
    </tbody>`;
}

// Store full data for client-side state filter
let allPrices = { vegetables: [], cereals: [], oilseeds: [] };
let currentState = 'all';

function filterMarket(state) {
  currentState = state;
  const f = arr => state === 'all' ? arr : arr.filter(r => r.state === state);
  renderTable('vegetableTable', f(allPrices.vegetables));
  renderTable('cerealTable',    f(allPrices.cereals));
  renderTable('oilseedTable',   f(allPrices.oilseeds));
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + name).classList.add('active');
}

async function loadMarket() {
  try {
    // Fetch all prices and stats in parallel
    const [pricesRes, statsRes] = await Promise.all([
      fetch(`${API_BASE}/market`),
      fetch(`${API_BASE}/market/stats`),
    ]);
    const pricesJson = await pricesRes.json();
    const statsJson  = await statsRes.json();

    // Populate stats row
    if (statsJson.success) {
      const s = statsJson.data;
      document.getElementById('marketStats').innerHTML = `
        <div class="mini-stat"><div class="ms-icon green">🌾</div><div><div class="ms-val">${s.wheatMSP}</div><div class="ms-lbl">Wheat MSP (per qtl)</div></div></div>
        <div class="mini-stat"><div class="ms-icon gold">🧅</div><div><div class="ms-val">${s.onionModal}</div><div class="ms-lbl">Onion Modal Price</div></div></div>
        <div class="mini-stat"><div class="ms-icon blue">🟡</div><div><div class="ms-val">${s.turmericSangli}</div><div class="ms-lbl">Turmeric (Sangli)</div></div></div>
        <div class="mini-stat"><div class="ms-icon red">📊</div><div><div class="ms-val">${s.mandisTracked}</div><div class="ms-lbl">Mandis Tracked</div></div></div>
      `;
    }

    // Group prices by category
    if (pricesJson.success) {
      allPrices.vegetables = pricesJson.data.filter(p => p.category === 'vegetables');
      allPrices.cereals    = pricesJson.data.filter(p => p.category === 'cereals');
      allPrices.oilseeds   = pricesJson.data.filter(p => p.category === 'oilseeds');

      renderTable('vegetableTable', allPrices.vegetables);
      renderTable('cerealTable',    allPrices.cereals);
      renderTable('oilseedTable',   allPrices.oilseeds);
    }
  } catch (err) {
    console.error('Market API error:', err);
    ['vegetableTable','cerealTable','oilseedTable'].forEach(id => {
      document.getElementById(id).innerHTML =
        '<tr><td colspan="6" style="text-align:center;padding:2rem;color:red;">Server not reachable. Please start the Node.js server.</td></tr>';
    });
  }
}

window.addEventListener('DOMContentLoaded', loadMarket);
