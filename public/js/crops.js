// public/js/crops.js
let activeCropFilter = 'all';
let allCrops = [];

function renderCrops(data) {
  const grid = document.getElementById('cropsGrid');
  if (!data.length) {
    grid.innerHTML = '<p style="color:#4a5c3f;padding:2rem;">No crops found matching your search.</p>';
    return;
  }
  const bgMap = {
    kharif: 'linear-gradient(135deg,#e8f5e9,#c8e6c9)',
    rabi:   'linear-gradient(135deg,#e3f2fd,#bbdefb)',
    annual: 'linear-gradient(135deg,#fff3e0,#ffe0b2)',
    zaid:   'linear-gradient(135deg,#fce4ec,#f8bbd0)',
  };
  grid.innerHTML = data.map(c => `
    <div class="crop-card">
      <div class="crop-img" style="background:${bgMap[c.season] || bgMap.kharif}">${c.emoji}</div>
      <div class="crop-body">
        <h3>${c.name}</h3>
        <div class="crop-tags">
          <span class="tag tag-${c.season}">${c.season.charAt(0).toUpperCase() + c.season.slice(1)}</span>
          <span class="tag tag-water">${c.water} Water</span>
        </div>
        <div class="crop-info">
          <div class="crop-info-item"><strong>${c.duration}</strong>Duration</div>
          <div class="crop-info-item"><strong>${c.temp}</strong>Temperature</div>
          <div class="crop-info-item"><strong>${c.soil}</strong>Soil Type</div>
          <div class="crop-info-item"><strong>${c.msp}</strong>MSP 2024-25</div>
        </div>
        <div class="crop-fertilizer"><strong>Fertilizer:</strong> ${c.fertilizer} kg/ha</div>
      </div>
    </div>
  `).join('');
}

function filterCrops(season, btn) {
  activeCropFilter = season;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('cropSearch').value.toLowerCase();
  renderCrops(allCrops.filter(c =>
    (season === 'all' || c.season === season) &&
    c.name.toLowerCase().includes(q)
  ));
}

function searchCrops() {
  const q = document.getElementById('cropSearch').value.toLowerCase();
  renderCrops(allCrops.filter(c =>
    (activeCropFilter === 'all' || c.season === activeCropFilter) &&
    c.name.toLowerCase().includes(q)
  ));
}

// ===== Load crops from API =====
async function loadCrops() {
  const grid = document.getElementById('cropsGrid');
  grid.innerHTML = '<div class="loading">Loading crops</div>';

  try {
    const res = await fetch(`${API_BASE}/crops`);
    const json = await res.json();
    if (json.success) {
      allCrops = json.data;
      renderCrops(allCrops);
    } else {
      grid.innerHTML = '<p style="color:red;padding:2rem;">Failed to load crops.</p>';
    }
  } catch (err) {
    grid.innerHTML = '<p style="color:red;padding:2rem;">Server not reachable. Please start the Node.js server.</p>';
    console.error('Crops API error:', err);
  }
}

loadCrops();
