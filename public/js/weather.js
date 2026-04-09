// public/js/weather.js

async function fetchWeather() {
  const city = document.getElementById('cityInput').value.trim() || 'shrirampur';

  document.getElementById('weatherDisplay').innerHTML = '<div class="loading">Loading weather data</div>';

  try {
    const res  = await fetch(`${API_BASE}/weather?city=${encodeURIComponent(city.toLowerCase())}`);
    const json = await res.json();

    if (!json.success) {
      document.getElementById('weatherDisplay').innerHTML = '<p style="color:red;">Failed to load weather.</p>';
      return;
    }

    const { current: d, forecast, agroTips } = json.data;

    document.getElementById('weatherDisplay').innerHTML = `
      <div class="weather-hero">
        <div class="weather-main">
          <div class="weather-icon-big">${d.icon}</div>
          <div>
            <div class="weather-temp">${d.temp}<span>°C</span></div>
            <div class="weather-desc">${d.desc}</div>
            <div class="weather-location">📍 ${d.city}</div>
          </div>
        </div>
        <div class="weather-details-row">
          <div class="w-detail"><div class="val">${d.feels}°C</div><div class="key">Feels Like</div></div>
          <div class="w-detail"><div class="val">${d.humidity}%</div><div class="key">Humidity</div></div>
          <div class="w-detail"><div class="val">${d.wind} km/h</div><div class="key">Wind</div></div>
          <div class="w-detail"><div class="val">${d.rain}</div><div class="key">Rain Chance</div></div>
          <div class="w-detail"><div class="val">${d.uv}</div><div class="key">UV Index</div></div>
          <div class="w-detail"><div class="val">${d.visibility} km</div><div class="key">Visibility</div></div>
        </div>
      </div>
    `;

    document.getElementById('forecastGrid').innerHTML = forecast.map(f => `
      <div class="forecast-card">
        <div class="day">${f.day}</div>
        <div class="f-icon">${f.icon}</div>
        <div class="f-temp">${f.high}° / <span style="color:#888;">${f.low}°</span></div>
        <div class="f-rain">🌧️ ${f.rain}</div>
      </div>
    `).join('');

    document.getElementById('agroTips').innerHTML = agroTips.map(t => `
      <div class="agro-tip">
        <div class="tip-icon">${t.icon}</div>
        <h4>${t.title}</h4>
        <p>${t.text}</p>
      </div>
    `).join('');

  } catch (err) {
    document.getElementById('weatherDisplay').innerHTML =
      '<p style="color:red;padding:2rem;">Server not reachable. Please start the Node.js server.</p>';
    console.error('Weather API error:', err);
  }
}

window.addEventListener('DOMContentLoaded', fetchWeather);
