import React, { useEffect, useState } from "react";

const QUICK_CITIES = ["Chennai", "Coimbatore", "Bengaluru", "Mumbai", "London"];

const FALLBACK_CITIES = {
  chennai: {
    city: "Chennai", country: "IN", temp: 31.2, feels_like: 34.1,
    humidity: 68, wind_kmh: 14.0, uv_index: 7, aqi: "Moderate (64)",
    visibility_km: 9.5, pressure_hpa: 1011, sunrise: "06:18 AM", sunset: "05:52 PM",
    description: "Partly Cloudy", theme: "cloudy", image: "./images/weather-cloudy.jpg",
    hourly: [
      { time: "12 PM", temp: 31, cond: "⛅" },
      { time: "3 PM", temp: 32, cond: "🌤️" },
      { time: "6 PM", temp: 29, cond: "☁️" },
      { time: "9 PM", temp: 27, cond: "🌙" },
      { time: "12 AM", temp: 26, cond: "🌙" }
    ],
    forecast: [
      { day: "Sat", high: 32, low: 25, cond: "Partly Cloudy" },
      { day: "Sun", high: 33, low: 26, cond: "Warm Sun" },
      { day: "Mon", high: 31, low: 25, cond: "Coastal Breeze" },
      { day: "Tue", high: 30, low: 24, cond: "Light Showers" },
      { day: "Wed", high: 32, low: 25, cond: "Clear Sky" }
    ]
  },
  coimbatore: {
    city: "Coimbatore", country: "IN", temp: 27.4, feels_like: 28.0,
    humidity: 58, wind_kmh: 11.2, uv_index: 6, aqi: "Good (38)",
    visibility_km: 10.0, pressure_hpa: 1014, sunrise: "06:31 AM", sunset: "06:04 PM",
    description: "Clear Golden Sky", theme: "sunny", image: "./images/weather-sunny.jpg",
    hourly: [
      { time: "12 PM", temp: 27, cond: "☀️" },
      { time: "3 PM", temp: 29, cond: "☀️" },
      { time: "6 PM", temp: 25, cond: "🌤️" },
      { time: "9 PM", temp: 22, cond: "🌙" },
      { time: "12 AM", temp: 21, cond: "🌙" }
    ],
    forecast: [
      { day: "Sat", high: 29, low: 20, cond: "Sunny" },
      { day: "Sun", high: 28, low: 19, cond: "Clear Breeze" },
      { day: "Mon", high: 29, low: 20, cond: "Golden Sun" },
      { day: "Tue", high: 27, low: 19, cond: "Partly Cloudy" },
      { day: "Wed", high: 28, low: 20, cond: "Clear Sky" }
    ]
  },
  bengaluru: {
    city: "Bengaluru", country: "IN", temp: 24.0, feels_like: 24.2,
    humidity: 76, wind_kmh: 16.5, uv_index: 4, aqi: "Good (42)",
    visibility_km: 7.2, pressure_hpa: 1015, sunrise: "06:35 AM", sunset: "05:59 PM",
    description: "Light Rain Showers", theme: "rain", image: "./images/weather-rain.jpg",
    hourly: [
      { time: "12 PM", temp: 24, cond: "🌦️" },
      { time: "3 PM", temp: 23, cond: "🌧️" },
      { time: "6 PM", temp: 21, cond: "🌧️" },
      { time: "9 PM", temp: 20, cond: "☁️" },
      { time: "12 AM", temp: 19, cond: "🌙" }
    ],
    forecast: [
      { day: "Sat", high: 24, low: 18, cond: "Light Rain" },
      { day: "Sun", high: 25, low: 18, cond: "Cloudy" },
      { day: "Mon", high: 26, low: 19, cond: "Pleasant Sun" },
      { day: "Tue", high: 24, low: 18, cond: "Evening Rain" },
      { day: "Wed", high: 25, low: 18, cond: "Partly Cloudy" }
    ]
  },
  mumbai: {
    city: "Mumbai", country: "IN", temp: 30.1, feels_like: 33.4,
    humidity: 72, wind_kmh: 19.0, uv_index: 8, aqi: "Moderate (78)",
    visibility_km: 8.5, pressure_hpa: 1012, sunrise: "07:03 AM", sunset: "06:06 PM",
    description: "Sunny Sea Breeze", theme: "sunny", image: "./images/weather-sunny.jpg",
    hourly: [
      { time: "12 PM", temp: 30, cond: "☀️" },
      { time: "3 PM", temp: 31, cond: "☀️" },
      { time: "6 PM", temp: 28, cond: "🌤️" },
      { time: "9 PM", temp: 26, cond: "🌙" },
      { time: "12 AM", temp: 25, cond: "🌙" }
    ],
    forecast: [
      { day: "Sat", high: 31, low: 24, cond: "Sunny" },
      { day: "Sun", high: 31, low: 24, cond: "Coastal Breeze" },
      { day: "Mon", high: 30, low: 23, cond: "Clear Sky" },
      { day: "Tue", high: 30, low: 23, cond: "Partly Cloudy" },
      { day: "Wed", high: 31, low: 24, cond: "Sunny" }
    ]
  },
  london: {
    city: "London", country: "GB", temp: 11.3, feels_like: 9.4,
    humidity: 82, wind_kmh: 21.0, uv_index: 2, aqi: "Good (28)",
    visibility_km: 6.4, pressure_hpa: 1004, sunrise: "08:02 AM", sunset: "03:54 PM",
    description: "Misty Rain & Clouds", theme: "rain", image: "./images/weather-rain.jpg",
    hourly: [
      { time: "12 PM", temp: 11, cond: "🌧️" },
      { time: "3 PM", temp: 10, cond: "🌧️" },
      { time: "6 PM", temp: 9, cond: "☁️" },
      { time: "9 PM", temp: 8, cond: "☁️" },
      { time: "12 AM", temp: 7, cond: "🌙" }
    ],
    forecast: [
      { day: "Sat", high: 11, low: 6, cond: "Light Rain" },
      { day: "Sun", high: 10, low: 5, cond: "Overcast" },
      { day: "Mon", high: 12, low: 6, cond: "Partly Cloudy" },
      { day: "Tue", high: 11, low: 7, cond: "Showers" },
      { day: "Wed", high: 13, low: 7, cond: "Clear Spells" }
    ]
  }
};

function toDisplayTemp(val, targetUnits) {
  return targetUnits === "metric" ? Math.round(val * 10) / 10 : Math.round(((val * 9) / 5 + 32) * 10) / 10;
}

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
      const isJson = res.headers.get("content-type")?.includes("application/json");
      if (!isJson) throw new Error("No live API");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to fetch weather");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch {
      const sample = FALLBACK_CITIES[targetCity.toLowerCase()];
      if (!sample) {
        setError(`City '${targetCity}' not found in standalone mode. Try Chennai, Coimbatore, Bengaluru, Mumbai, or London.`);
        setWeather(null);
      } else {
        setWeather({
          ...sample,
          temp: toDisplayTemp(sample.temp, targetUnits),
          feels_like: toDisplayTemp(sample.feels_like, targetUnits),
          hourly: sample.hourly.map((h) => ({ ...h, temp: Math.round(toDisplayTemp(h.temp, targetUnits)) })),
          forecast: sample.forecast.map((f) => ({
            ...f,
            high: Math.round(toDisplayTemp(f.high, targetUnits)),
            low: Math.round(toDisplayTemp(f.low, targetUnits))
          })),
          source: "standalone-demo"
        });
      }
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
            <section className="wx-scene-card">
              <img src={weather.image || "./images/weather-cloudy.jpg"} alt={weather.description} />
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

            <aside className="wx-telemetry">
              <div className="wx-glass wx-stat-card"><small>Humidity</small><strong>{weather.humidity}%</strong></div>
              <div className="wx-glass wx-stat-card"><small>Wind Speed</small><strong>{weather.wind_kmh} km/h</strong></div>
              <div className="wx-glass wx-stat-card"><small>UV Index</small><strong>{weather.uv_index} / 11</strong></div>
              <div className="wx-glass wx-stat-card"><small>Visibility</small><strong>{weather.visibility_km} km</strong></div>
              <div className="wx-glass wx-stat-card"><small>Pressure</small><strong>{weather.pressure_hpa} hPa</strong></div>
              <div className="wx-glass wx-stat-card"><small>Sun Cycle</small><strong>{weather.sunrise} / {weather.sunset}</strong></div>
            </aside>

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
