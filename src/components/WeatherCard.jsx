import { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';
import Alert from './Alert';

const API_KEY = '21571e236ae1e7500c50aabca16ad13c';

function WeatherCard({ location, unit }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!location) return;

    setLoading(true);
    setError('');

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(location)}&appid=${API_KEY}&units=${unit}`)
      .then((res) => {
        if (!res.ok) throw new Error('Город не найден');
        return res.json();
      })
      .then((data) => {
        setWeather(data);
      })
      .catch((err) => {
        setError(err.message);
        setWeather(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [location, unit]);

  if (loading) return <LoadingSpinner />;
  if (error) return <Alert message={error} />;
  if (!weather) return null;

  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="flex flex-col items-center gap-6 text-white">
      <div className="text-center">
        <p className="text-lg font-medium">{weather.name}</p>
        <div className="flex items-center justify-center gap-4">
          <span className="text-6xl font-bold">
            {Math.round(weather.main.temp)}{tempUnit}
          </span>
          <img
            src={iconUrl}
            alt={weather.weather[0].main}
            className="w-16 h-16"
          />
          <span className="text-lg font-medium">
            {weather.weather[0].main}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-black/35 backdrop-blur-md rounded-xl px-6 py-4 text-center text-sm">
        <div>
          <p className="font-semibold">
            {Math.round(weather.main.feels_like)}{tempUnit}
          </p>
          <p className="text-white/75">Feels Like</p>
        </div>
        <div>
          <p className="font-semibold">{weather.main.humidity}%</p>
          <p className="text-white/75">Humidity</p>
        </div>
        <div>
          <p className="font-semibold">
            {Math.round(weather.main.temp_max)}{tempUnit}
          </p>
          <p className="text-white/75">Max Temp</p>
        </div>
        <div>
          <p className="font-semibold">
            {Math.round(
              unit === 'metric'
                ? weather.wind.speed
                : weather.wind.speed * 0.44704
            )} m/s
          </p>
          <p className="text-white/75">Wind Speed</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;