import React, { useState } from 'react';
import type { Airport } from '../types';

interface FlightSearchProps {
  airports: Airport[];
  onSearch: (origin: string, destination: string) => void;
  isLoading: boolean;
}

const FlightSearch: React.FC<FlightSearchProps> = ({ airports, onSearch, isLoading }) => {
  const [origin, setOrigin] = useState(airports[0]?.code || '');
  const [destination, setDestination] = useState(airports[1]?.code || '');
  const [error, setError] = useState('');

  const handleSearch = () => {
    if (origin === destination) {
      setError('El origen y el destino no pueden ser iguales.');
      return;
    }
    setError('');
    onSearch(origin, destination);
  };

  const commonSelectClasses = "w-full bg-black/30 border border-radar-blue/50 focus:border-radar-green rounded py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-radar-green/50 transition-all";

  return (
    <div className="p-4 border-b-2 border-radar-blue/20">
      <h2 className="text-xl font-orbitron text-radar-blue mb-4">Planificador de Vuelo</h2>
      <div className="grid grid-cols-1 gap-4 mb-4">
        <div>
          <label htmlFor="origin" className="block text-radar-green text-sm font-bold mb-2">Origen</label>
          <select id="origin" value={origin} onChange={(e) => setOrigin(e.target.value)} className={commonSelectClasses}>
            {airports.map(a => <option key={a.code} value={a.code} className="bg-radar-bg text-white">{a.name} ({a.code})</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="destination" className="block text-radar-green text-sm font-bold mb-2">Destino</label>
          <select id="destination" value={destination} onChange={(e) => setDestination(e.target.value)} className={commonSelectClasses}>
            {airports.map(a => <option key={a.code} value={a.code} className="bg-radar-bg text-white">{a.name} ({a.code})</option>)}
          </select>
        </div>
      </div>
      {error && <p className="text-radar-amber text-center text-sm mb-3">{error}</p>}
      <button
        onClick={handleSearch}
        disabled={isLoading}
        className="w-full bg-radar-blue hover:bg-radar-green text-radar-bg font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition-all duration-300 font-orbitron tracking-wider disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? 'CALCULANDO...' : 'BUSCAR RUTA'}
      </button>
    </div>
  );
};

export default FlightSearch;