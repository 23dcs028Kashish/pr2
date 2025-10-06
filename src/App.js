// App.js
import React, { useState } from 'react';
import './App.css';

const weatherData = {
  Surat: { temperature: '25°C', condition: 'Sunny' },
  Modasa: { temperature: '18°C', condition: 'Cloudy' },
  Delhi: { temperature: '30°C', condition: 'Hot' },
  Gandhinagar: { temperature: '22°C', condition: 'Rainy' },
};

const API_KEY = 'e0822c689a52429c94f92426253006';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const getWeather = async () => {
  if (!city) {
    setError('Please enter a city name.');
    setWeather(null);
    return;
  }

  const localData = weatherData[city];
  if (localData) {
    setWeather(localData);
    setError('');
    return;
  }

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}`
      );

      if (!response.ok) throw new Error('API fetch failed');

      const data = await response.json();

      const formatted = {
        temperature: `${data.current.temp_c}°C`,
        condition: data.current.condition.text,
      };

      setWeather(formatted);
      setError('');
    } catch (err) {
      const fallback = weatherData[city];
      if (fallback) {
        setWeather(fallback);
        setError('');
      } else {
        setWeather(null);
        setError('City not found in API or fallback list.');
      }
    }
  };

  return (
    <div className="weather-container">
      <h2>Smart Weather App</h2>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Get Weather</button>

      {weather && (
        <div className="result">
          <p>The temperature in {city} is {weather.temperature} with {weather.condition}.</p>
        </div>
      )}

      {error && <p className="result">{error}</p>}
    </div>
  );
}

export default App;
