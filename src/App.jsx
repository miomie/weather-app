import { useState, useEffect } from 'react';
import UnitSelect from './components/UnitSelect';
import DateDisplay from './components/DateDisplay';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import Alert from './components/Alert';
import Footer from './components/Footer';
import './App.css';

const API_KEY = '21571e236ae1e7500c50aabca16ad13c';

function App() {
  const [unit, setUnit] = useState('metric');
  const [location, setLocation] = useState('Minsk');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!location) return;

    setLoading(true);
    setError('');

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=${unit}`)
      .then((res) => {
        if (!res.ok) throw new Error('Город не найден');
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setWeather(null);
        setLoading(false);
      });
  }, [location, unit]);

  return (
    <div className="min-h-screen p-4 flex flex-col items-center gap-4">
      <div className="w-full flex justify-start">
        <UnitSelect unit={unit} onChange={setUnit} />
      </div>

      <SearchBar onSearch={setLocation} />
      <DateDisplay />

      {loading && <LoadingSpinner />}
      <Alert message={error} />
      {weather && <WeatherCard weather={weather} unit={unit} />}

      <Footer />
    </div>
  );
}

export default App;