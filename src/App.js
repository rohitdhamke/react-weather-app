import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [bgClass, setBgClass] = useState("default");

  async function getWeather() {
    if (!city.trim()) {
      alert("City name required!");
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=606891c09e8eeab847fe39bb62db70f4&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setWeather(null);
        alert("City not found!");
        return;
      }

      setWeather(data);

      // 🌤 Change background based on temperature / weather
      if (data.weather[0].main.toLowerCase().includes("rain")) {
        setBgClass("rainy");
      } else if (data.main.temp > 30) {
        setBgClass("hot");
      } else if (data.main.temp < 10) {
        setBgClass("cold");
      } else {
        setBgClass("default");
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  }

  return (
    <div className={`app ${bgClass}`}>
      <div className="container">
        <h1 className="title">🌎 Weather App</h1>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="city-input"
        />
        <button onClick={getWeather} className="search-btn">
          🔍 Search
        </button>

        {weather && (
          <div className="card">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <p>🌤 {weather.weather[0].main}</p>
            <p>🌡 Temp: {weather.main.temp} °C</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>🌬 Wind: {weather.wind.speed} m/s</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
