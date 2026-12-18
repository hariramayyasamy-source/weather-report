import React, { useEffect, useState } from "react";

const QUICK_CITIES = ["Chennai", "Coimbatore", "Bengaluru", "Mumbai", "London"];

export default function App() {
  const [city, setCity] = useState("Chennai");
  const [searchInput, setSearchInput] = useState("");
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);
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

  const unitSymbol = units === "metric" ? "°C" : "°F";

  return (
    <div className="container">
      <header className="topbar">
        <div>
          <span className="eyebrow">React · Flask API Proxy · OpenWeatherMap</span>
          <h1>Weather-Report</h1>
        </div>
        <button
          type="button"
          className="unit-btn"
          onClick={() => setUnits((u) => (u === "metric" ? "imperial" : "metric"))}
        >
          Switch to {units === "metric" ? "°F" : "°C"}
        </button>
      </header>

      <form className="panel search-row" onSubmit={handleSearch}>
        <input
          placeholder="Search city (e.g., Chennai, London)..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="btn-primary">Search</button>
      </form>

      <div className="quick-cities">
        {QUICK_CITIES.map((c) => (
          <button
            key={c}
            type="button"
            className={c.toLowerCase() === city.toLowerCase() ? "chip active" : "chip"}
            onClick={() => setCity(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && <div className="panel">Loading weather stream...</div>}
      {error && <div className="panel alert">{error}</div>}

      {weather && !loading && (
        <section className="panel weather-grid">
          <div className="main-card">
            <span className="eyebrow">{weather.city}{weather.country ? `, ${weather.country}` : ""}</span>
            <div className="temp">{weather.temp}{unitSymbol}</div>
            <p className="desc">{weather.description}</p>
            <small className="source">Source: {weather.source}</small>
          </div>
          <div className="metrics">
            <div className="metric"><small>Feels Like</small><strong>{weather.feels_like}{unitSymbol}</strong></div>
            <div className="metric"><small>Humidity</small><strong>{weather.humidity}%</strong></div>
            <div className="metric"><small>Wind Speed</small><strong>{weather.wind_kmh} km/h</strong></div>
          </div>
        </section>
      )}
    </div>
  );
}
