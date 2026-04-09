// public/js/schemes.js

let allSchemes = [];

function renderSchemes(data) {
  document.getElementById('schemesGrid').innerHTML = data.map(s => `
    <div class="scheme-card">
      <div class="scheme-header">
        <div class="scheme-icon">${s.icon}</div>
        <div class="scheme-title">
          <h3>${s.name}</h3>
          <span class="scheme-badge ${s.badge}">${s.badgeLabel}</span>
        </div>
      </div>
      <div class="scheme-body">
        <p>${s.desc}</p>
        <div class="scheme-amount">
          <span>💵</span>
          <div>
            <div class="amt">${s.amount}</div>
            <div class="amt-lbl">Benefit Amount</div>
          </div>
        </div>
        <ul class="eligibility-list">
          ${s.eligibility.map(e => `<li>${e}</li>`).join('')}
        </ul>
      </div>
      <div class="scheme-footer">
        <button class="btn-apply" onclick="applyScheme('${s.name}', '${s._id}')">Apply Now</button>
        <button class="btn-details" onclick="showToast('Redirecting to official portal...')">Know More</button>
      </div>
    </div>
  `).join('');
}

function filterSchemes(type, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSchemes(type === 'all' ? allSchemes : allSchemes.filter(s => s.category === type));
}

// Open apply modal with scheme name prefilled
function applyScheme(name, id) {
  document.getElementById('applyTitle').textContent = `Apply for: ${name}`;
  // Store scheme info for submission
  document.getElementById('modal-apply').dataset.schemeName = name;
  document.getElementById('modal-apply').dataset.schemeId   = id;
  openModal('apply');
}

// Submit application to API
async function submitApplication() {
  const modal      = document.getElementById('modal-apply');
  const schemeName = modal.dataset.schemeName;
  const schemeId   = modal.dataset.schemeId;

  const inputs = modal.querySelectorAll('input');
  const fullName    = inputs[0].value.trim();
  const aadhaar     = inputs[1].value.trim();
  const bankAccount = inputs[2].value.trim();
  const landHolding = inputs[3].value.trim();

  if (!fullName || !aadhaar || !bankAccount || !landHolding) {
    return showToast('⚠️ Please fill all fields.');
  }

  try {
    const res = await fetch(`${API_BASE}/schemes/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, aadhaar, bankAccount, landHolding: parseFloat(landHolding), schemeName, schemeId }),
    });
    const json = await res.json();

    closeModal('apply');
    if (json.success) {
      showToast(`✅ Application submitted! ID: ${json.applicationId}`);
    } else {
      showToast(`❌ ${json.message}`);
    }
  } catch (err) {
    closeModal('apply');
    showToast('❌ Server not reachable. Please try again.');
    console.error('Apply API error:', err);
  }
}

// Load schemes from API
async function loadSchemes() {
  const grid = document.getElementById('schemesGrid');
  grid.innerHTML = '<div class="loading">Loading schemes</div>';

  try {
    const res  = await fetch(`${API_BASE}/schemes`);
    const json = await res.json();
    if (json.success) {
      allSchemes = json.data;
      renderSchemes(allSchemes);
    } else {
      grid.innerHTML = '<p style="color:red;padding:2rem;">Failed to load schemes.</p>';
    }
  } catch (err) {
    grid.innerHTML = '<p style="color:red;padding:2rem;">Server not reachable. Please start the Node.js server.</p>';
    console.error('Schemes API error:', err);
  }
}

loadSchemes();
