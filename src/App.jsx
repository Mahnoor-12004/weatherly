import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://wttr.in/${encodeURIComponent(city)}?format=j1`
      );

      if (!response.ok) {
        throw new Error("Weather could not be found.");
      }

      const data = await response.json();

      if (!data.current_condition) {
        throw new Error("Weather could not be found.");
      }

      setWeather(data.current_condition[0]);
    } catch (error) {
      setError("Could not find this city. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      searchWeather();
    }
  };

  return (
    <div className="app">

      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <span>☀️</span>
          <h1>Weatherly</h1>
        </div>

        <p>
          Check the weather anywhere in the world
        </p>
      </header>

      {/* SEARCH */}
      <div className="search-box">

        <input
          type="text"
          placeholder="Search a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button onClick={searchWeather}>
          Search
        </button>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="message">
          <div className="loader"></div>
          <p>Finding weather...</p>
        </div>
      )}

      {/* ERROR */}
      {error && !loading && (
        <div className="error-box">
          ⚠️ {error}
        </div>
      )}

      {/* WEATHER */}
      {weather && !loading && (

        <div className="weather-card">

          <div className="weather-top">

            <div>
              <p className="small-title">
                CURRENT WEATHER
              </p>

              <h2>{city}</h2>

              <p className="condition">
                {weather.weatherDesc[0].value}
              </p>
            </div>

            <div className="main-temperature">
              <span>☀️</span>
              <strong>{weather.temp_C}°</strong>
            </div>

          </div>


          {/* DETAILS */}
          <div className="details">

            <div className="detail-card">
              <span>🌡️</span>
              <div>
                <p>Feels like</p>
                <strong>{weather.FeelsLikeC}°C</strong>
              </div>
            </div>

            <div className="detail-card">
              <span>💧</span>
              <div>
                <p>Humidity</p>
                <strong>{weather.humidity}%</strong>
              </div>
            </div>

            <div className="detail-card">
              <span>💨</span>
              <div>
                <p>Wind</p>
                <strong>{weather.windspeedKmph} km/h</strong>
              </div>
            </div>

            <div className="detail-card">
              <span>👁️</span>
              <div>
                <p>Visibility</p>
                <strong>{weather.visibility} km</strong>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* EMPTY STATE */}
      {!weather && !loading && !error && (
        <div className="welcome">

          <div className="sun">
            ☀️
          </div>

          <h2>What's the weather like?</h2>

          <p>
            Enter a city above to see its current weather.
          </p>

        </div>
      )}

      <footer>
        Weather data powered by wttr.in
      </footer>

    </div>
  );
}

export default App;