import { useState } from "react";
import "./App.css";

const API_KEY = "82af3dfe689e488fbec74918252106";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("City not found. Please try again.");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Pick background gradient based on weather condition
  function getBg(condition) {
    if (!condition) return "gradient-default";
    const c = condition.toLowerCase();
    if (c.includes("sunny") || c.includes("clear")) return "gradient-sunny";
    if (c.includes("rain") || c.includes("drizzle")) return "gradient-rainy";
    if (c.includes("snow") || c.includes("blizzard")) return "gradient-snowy";
    if (c.includes("cloud") || c.includes("overcast")) return "gradient-cloudy";
    if (c.includes("thunder") || c.includes("storm")) return "gradient-stormy";
    return "gradient-default";
  }

  const bgClass = weather ? getBg(weather.current.condition.text) : "gradient-default";

  return (
    <div className={`app-bg ${bgClass}`}>
      {/* Floating bubbles for background effect */}
      <div className="bubbles">
        {[...Array(8)].map((_, i) => <span key={i} className="bubble" />)}
      </div>

      <div className="container">
        <h1 className="title">🌤 Weather Dashboard</h1>
        <p className="subtitle">Search any city in the world</p>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {loading && (
          <div className="loader-wrap">
            <div className="spinner" />
            <p>Fetching weather...</p>
          </div>
        )}

        {error && <p className="error">⚠️ {error}</p>}

        {weather && <WeatherCard data={weather} />}
      </div>
    </div>
  );
}

function WeatherCard({ data }) {
  const { location, current } = data;

  return (
    <div className="weather-card">
      <div className="location">
        <h2>{location.name}</h2>
        <span>{location.region}, {location.country}</span>
      </div>

      <div className="weather-icon-wrap">
        <img src={current.condition.icon} alt={current.condition.text} />
        <p className="condition-text">{current.condition.text}</p>
      </div>

      <div className="temp-main">
        {current.temp_c}°C
      </div>
      <p className="feels-like">Feels like {current.feelslike_c}°C</p>

      <div className="stats-grid">
        <div className="stat-box">
          <span className="stat-icon">💧</span>
          <span className="stat-value">{current.humidity}%</span>
          <span className="stat-label">Humidity</span>
        </div>
        <div className="stat-box">
          <span className="stat-icon">💨</span>
          <span className="stat-value">{current.wind_kph} kph</span>
          <span className="stat-label">Wind</span>
        </div>
        <div className="stat-box">
          <span className="stat-icon">👁️</span>
          <span className="stat-value">{current.vis_km} km</span>
          <span className="stat-label">Visibility</span>
        </div>
        <div className="stat-box">
          <span className="stat-icon">🌡️</span>
          <span className="stat-value">{current.pressure_mb} mb</span>
          <span className="stat-label">Pressure</span>
        </div>
      </div>
    </div>
  );
}

export default App;
