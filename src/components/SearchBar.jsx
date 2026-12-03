import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
    setCity('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search Location"
        className="px-4 py-2 rounded-full border border-white/50 bg-slate-900/60 text-white placeholder-white/60 outline-none focus:border-white"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-full border border-white/50 bg-slate-900/60 text-white font-medium cursor-pointer hover:bg-slate-800/80"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;