import React, { useState, useEffect } from 'react';

const WeatherDashboard = () => {
  const [city, setCity] = useState('London');
  const [input, setInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = 'YOUR_WEATHERBIT_API_KEY';

  useEffect(() => {
    // 1. Initialize AbortController for cleanup
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city}&key=${API_KEY}`,
          { signal } // Pass the signal to fetch
        );
        
        if (!response.ok) throw new Error('City not found');
        
        const result = await response.json();
        setWeather(result.data[0]);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

    // 2. Cleanup Function
    return () => {
      controller.abort(); // Cancels the request if city changes or component unmounts
    };
  }, [city]); // 3. Dependency Array: Refetch when 'city' state changes

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim()) setCity(input);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Weather Dashboard</h1>
      
      <form onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Enter city name..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {weather && !loading && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px' }}>
          <h2>{weather.city_name}, {weather.country_code}</h2>
          <p>Temperature: {weather.temp}°C</p>
          <p>Condition: {weather.weather.description}</p>
          <p>Humidity: {weather.rh}%</p>
        </div>
      )}
    </div>
  );
};

export default WeatherDashboard;
