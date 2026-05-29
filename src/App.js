import React, { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = '09958b546690cff86b26bae5931e3d45';

  const fetchWeather = async (e) => {
    e.preventDefault();
    
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif', marginTop: '50px' }}>
      <h1>Weather Search</h1>
      
      <form onSubmit={fetchWeather}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', marginRight: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', borderRadius: '4px' }}>
          Search
        </button>
      </form>

      <hr style={{ width: '50%', margin: '30px auto', borderColor: '#eee' }} />

      {loading && <h2>Loading...</h2>}

      {error && <h2 style={{ color: 'red', fontWeight: 'normal' }}>{error}</h2>}

      {weather && !loading && !error && (
        <div style={{ marginTop: '20px', background: '#f9f9f9', display: 'inline-block', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          <h2>{weather.name}, {weather.sys.country}</h2>
          <h3 style={{ margin: '15px 0' }}>Temperature: {weather.main.temp}°C</h3>
          <h3 style={{ fontWeight: 'normal', textTransform: 'capitalize' }}>Condition: {weather.weather[0].description}</h3>
        </div>
      )}
    </div>
  );
}

export default App;