
import React from 'react';
import type { Aircraft } from '../types';

interface ActiveFlightsProps {
  aircrafts: Aircraft[];
  onLandAircraft: (aircraftId: string) => void;
}

const ActiveFlights: React.FC<ActiveFlightsProps> = ({ aircrafts, onLandAircraft }) => {
  const inFlightAircrafts = aircrafts.filter(a => a.status === 'in-flight');

  return (
    <div className="bg-panel-bg border-2 border-radar-blue/30 rounded-lg shadow-lg shadow-radar-blue/10 p-4 flex flex-col backdrop-blur-sm mb-4 h-64">
      <h3 className="text-xl font-orbitron text-radar-blue mb-4 flex-shrink-0">Vuelos Activos</h3>
      {inFlightAircrafts.length > 0 ? (
        <ul className="space-y-3 overflow-y-auto pr-2">
          {inFlightAircrafts.map(aircraft => (
            <li key={aircraft.id} className="bg-black/20 p-3 rounded-md flex justify-between items-center animate-fadeIn">
              <div>
                <p className="font-bold font-orbitron text-white">{aircraft.flightNumber}</p>
                <p className="text-sm text-gray-400">{aircraft.from.code} → {aircraft.to.code}</p>
              </div>
              <button
                onClick={() => onLandAircraft(aircraft.id)}
                className="bg-radar-amber hover:bg-white text-black font-bold py-1 px-3 text-sm rounded transition-colors duration-200"
              >
                ATERRRIZAR
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-400 mt-4">Todas las aeronaves han aterrizado.</p>
      )}
    </div>
  );
};

export default ActiveFlights;