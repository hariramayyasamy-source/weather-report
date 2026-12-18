import React, { useEffect, useState } from "react";

const QUICK_CITIES = ["Chennai", "Coimbatore", "Bengaluru", "Mumbai", "London"];

export default function App() {
  const [city, setCity] = useState("Chennai");
  const [searchInput, setSearchInput] = useState("");
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);
  const [pinned, setPinned] = useState(["Chennai", "Bengaluru"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadWeather(targetCity, targetUnits) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/weather?city=${encodeURIComponent(targetCity)}&units=${encodeURIComponent(targetUnits)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to fetch weather");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch {
      setError("Could not reach Flask weather proxy on port 5002.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWeather(city, units);
  }, [city, units]);

  function handleSearch(e) {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setCity(searchInput.trim());
    setSearchInput("");
  }

  function togglePin(targetCity) {
    setPinned((prev) =>
      prev.includes(targetCity) ? prev.filter((c) => c !== targetCity) : [...prev, targetCity]
    );
  }

  const unitSymbol = units === "metric" ? "°C" : "°F";
  const themeClass = weather?.theme ? `theme-${weather.theme}` : "theme-cloudy";

  return (
    <div className={`wx-stage ${themeClass}`}>
      <div className="wx-shell">
        <header className="wx-header">
          <div className="wx-brand">
            <span className="wx-pill">Flask API Proxy · OpenWeatherMap</span>
            <h1>Weather-Report Studio</h1>
          </div>

          <div className="wx-header-actions">
            <form className="wx-search" onSubmit={handleSearch}>
              <input
                placeholder="Search city (e.g., Coimbatore, London)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <button type="submit">Go</button>
            </form>
            <button
              type="button"
              className="wx-unit-toggle"
              onClick={() => setUnits((u) => (u === "metric" ? "imperial" : "metric"))}
            >
              {units === "metric" ? "°C → °F" : "°F → °C"}
            </button>
          </div>
        </header>

        <div className="wx-city-bar">
          {QUICK_CITIES.map((c) => (
            <button
              key={c}
              type="button"
              className={c.toLowerCase() === city.toLowerCase() ? "wx-city active" : "wx-city"}
              onClick={() => setCity(c)}
            >
              {pinned.includes(c) ? "★ " : ""}
              {c}
            </button>
          ))}
        </div>

        {loading && <div className="wx-glass">Syncing live weather stream...</div>}
        {error && <div className="wx-glass wx-alert">{error}</div>}

        {weather && !loading && (
          <div className="wx-grid">
            {/* Hero Visual Scene Card */}
            <section className="wx-scene-card">
              <img src={weather.image || "/images/weather-cloudy.jpg"} alt={weather.description} />
              <div className="wx-scene-overlay">
                <div className="wx-scene-top">
                  <div>
                    <span className="wx-loc">{weather.city}{weather.country ? `, ${weather.country}` : ""}</span>
                    <h2>{weather.description}</h2>
                  </div>
                  <button type="button" className="wx-pin-btn" onClick={() => togglePin(weather.city)}>
                    {pinned.includes(weather.city) ? "★ Pinned" : "☆ Pin City"}
                  </button>
                </div>

                <div className="wx-scene-bottom">
                  <div className="wx-big-temp">{weather.temp}{unitSymbol}</div>
                  <div className="wx-sub-stats">
                    <span>Feels like {weather.feels_like}{unitSymbol}</span>
                    <span>•</span>
                    <span>AQI: {weather.aqi}</span>
                    <span>•</span>
                    <span>Proxy: {weather.source}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Telemetry Grid */}
            <aside className="wx-telemetry">
              <div className="wx-glass wx-stat-card"><small>Humidity</small><strong>{weather.humidity}%</strong></div>
              <div className="wx-glass wx-stat-card"><small>Wind Speed</small><strong>{weather.wind_kmh} km/h</strong></div>
              <div className="wx-glass wx-stat-card"><small>UV Index</small><strong>{weather.uv_index} / 11</strong></div>
              <div className="wx-glass wx-stat-card"><small>Visibility</small><strong>{weather.visibility_km} km</strong></div>
              <div className="wx-glass wx-stat-card"><small>Pressure</small><strong>{weather.pressure_hpa} hPa</strong></div>
              <div className="wx-glass wx-stat-card"><small>Sun Cycle</small><strong>{weather.sunrise} / {weather.sunset}</strong></div>
            </aside>

            {/* Hourly Strip */}
            {weather.hourly?.length > 0 && (
              <section className="wx-glass wx-span2">
                <h3>Today’s Hourly Trend</h3>
                <div className="wx-hourly">
                  {weather.hourly.map((h) => (
                    <div className="wx-hour-item" key={h.time}>
                      <span>{h.time}</span>
                      <div className="wx-hour-ico">{h.cond}</div>
                      <strong>{h.temp}{unitSymbol}</strong>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5-Day Outlook */}
            {weather.forecast?.length > 0 && (
              <section className="wx-glass wx-span2">
                <h3>5-Day Outlook</h3>
                <div className="wx-forecast">
                  {weather.forecast.map((d) => (
                    <div className="wx-day-item" key={d.day}>
                      <strong>{d.day}</strong>
                      <span>{d.cond}</span>
                      <b>{d.high}{unitSymbol} / {d.low}{unitSymbol}</b>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
