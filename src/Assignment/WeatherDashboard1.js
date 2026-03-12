import React, { useState, useEffect } from 'react';

const Weather = () => {
  const [city, setCity] = useState('New York'); // The city we are FETCHING
  const [input, setInput] = useState('');      // The text in the INPUT field
  const [weather, setWeather] = useState(null);

  const API_KEY = 'YOUR_API_KEY';

  useEffect(() => {
    let isCancelled = false; // Simple cleanup flag

    fetch(`https://weatherbit.io{city}&key=${API_KEY}`)
      .then(res => res.json())
      .then(result => {
        if (!isCancelled) setWeather(result.data[0]);
      })
      .catch(err => console.error(err));

    // Cleanup: prevents setting state if component unmounts
    return () => { isCancelled = true; };
  }, [city]); // Runs on mount and whenever 'city' changes

  return (
    <div>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Type city..." 
      />
      <button onClick={() => setCity(input)}>Search</button>

      {weather && (
        <div>
          <h3>{weather.city_name}</h3>
          <p>{weather.temp}°C - {weather.weather.description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
