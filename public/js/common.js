// public/js/common.js

// ===== API BASE URL =====
// Change this to your server URL if deployed
const API_BASE = 'https://smart-farmer-website.onrender.com/api';

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 5000);
}

// ===== MODALS =====
function openModal(name) {
  document.getElementById('modal-' + name).classList.add('open');
}
function closeModal(name) {
  document.getElementById('modal-' + name).classList.remove('open');
}

// ===== AUTH =====
// Save token & user to localStorage after login/signup
function saveAuth(token, user) {
  localStorage.setItem('kd_token', token);
  localStorage.setItem('kd_user', JSON.stringify(user));
}
function getToken() {
  return localStorage.getItem('kd_token');
}
function getUser() {
  const u = localStorage.getItem('kd_user');
  return u ? JSON.parse(u) : null;
}
function isLoggedIn() {
  return !!getToken();
}
function logout() {
  localStorage.removeItem('kd_token');
  localStorage.removeItem('kd_user');
  showToast('Logged out successfully.');
  setTimeout(() => location.reload(), 1000);
}

// ===== API HELPER =====
async function apiCall(endpoint, method = 'GET', body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  const token = getToken();
  if (token) opts.headers['Authorization'] = `Bearer ${token}`;
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(API_BASE + endpoint, opts);
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

// ===== LOGIN via API =====
async function fakeLogin() {
  const mobile = document.querySelector('#modal-login input[type="text"]').value.trim();
  const password = document.querySelector('#modal-login input[type="password"]').value.trim();

  if (!mobile || !password) {
    return showToast('⚠️ Please enter mobile and password.');
  }

  const { ok, data } = await apiCall('/auth/login', 'POST', { mobile, password });

  if (ok) {
    saveAuth(data.token, data.user);
    closeModal('login');
    showToast(`✅ Welcome back, ${data.user.fullName}!`);
    setTimeout(() => location.reload(), 1000);
  } else {
    const msg = data.errors ? data.errors[0].msg : data.message;
    showToast(`❌ ${msg}`);
  }
}

// ===== SIGNUP via API =====
async function fakeSignup() {
  const fullName = document.querySelector('#modal-signup input[type="text"]').value.trim();
  const mobile   = document.querySelector('#modal-signup input[type="tel"]').value.trim();
  const state    = document.querySelector('#modal-signup select').value;
  const aadhaar  = document.querySelectorAll('#modal-signup input[type="text"]')[1]?.value.trim();

  if (!fullName || !mobile || !state) {
    return showToast('⚠️ Please fill all required fields.');
  }

  // Default password = mobile number (user should change it later)
  const { ok, data } = await apiCall('/auth/register', 'POST', {
    fullName, mobile, state, aadhaar,
    password: mobile, // Simple default; add a password field for production
  });

  if (ok) {
    saveAuth(data.token, data.user);
    closeModal('signup');
    showToast('✅ Registration successful! Welcome to Krishi Darpan.');
    setTimeout(() => location.reload(), 1000);
  } else {
    const msg = data.errors ? data.errors[0].msg : data.message;
    showToast(`❌ ${msg}`);
  }
}

// ===== UPDATE NAV for logged-in users =====
document.addEventListener('DOMContentLoaded', () => {
  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(el => {
    el.addEventListener('click', e => {
      if (e.target === el) el.classList.remove('open');
    });
  });

  // Show user name in nav if logged in
  const user = getUser();
  const authDiv = document.querySelector('.nav-auth');
  if (user && authDiv) {
    authDiv.innerHTML = `
      <span style="color:#a8d5a2;font-size:0.88rem;">👋 ${user.fullName.split(' ')[0]}</span>
      <button class="btn-login" onclick="logout()">Logout</button>
    `;
  }
});
