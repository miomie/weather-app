import { useState } from 'react';
import UnitSelect from './components/UnitSelect';
import DateDisplay from './components/DateDisplay';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [unit, setUnit] = useState('metric');
  const [location, setLocation] = useState('Minsk');

  return (
    <div className="min-h-screen p-4 flex flex-col items-center gap-4">
      <div className="w-full flex justify-start">
        <UnitSelect unit={unit} onChange={setUnit} />
      </div>

      <SearchBar onSearch={setLocation} />
      <DateDisplay />

      <WeatherCard location={location} unit={unit} />

      <Footer />
    </div>
  );
}

export default App;