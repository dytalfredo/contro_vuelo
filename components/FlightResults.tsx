

import React, { useState, useEffect } from 'react';
import type { SearchResult, Route } from '../types';

interface FlightResultsProps {
  searchResult: SearchResult | undefined;
  onPurchaseTicket: (route: Route) => void;
  onClearSearchResults: () => void;
}

const FlightResults: React.FC<FlightResultsProps> = ({ searchResult, onPurchaseTicket, onClearSearchResults }) => {
  const [purchaseStatus, setPurchaseStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  useEffect(() => {
    // Restablecer el estado de compra cuando se realiza una nueva búsqueda
    if (searchResult) {
      setPurchaseStatus('idle');
    }
  }, [searchResult]);

  const formatDuration = (minutes: number) => {
    if (minutes === Infinity) return 'N/A';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  const handlePurchase = async () => {
    if (searchResult?.route) {
      setPurchaseStatus('processing');
      // Simular retraso de API / registro
      await new Promise(resolve => setTimeout(resolve, 1200));
      onPurchaseTicket(searchResult.route);
      setPurchaseStatus('success');
      // Mostrar mensaje de éxito antes de limpiar
      await new Promise(resolve => setTimeout(resolve, 1500));
      onClearSearchResults();
    }
  };
  
  if (searchResult === undefined) {
    return (
      <div className="p-4 text-center text-gray-400">
        <p>Planifique su viaje seleccionando un origen y destino.</p>
      </div>
    );
  }

  const { route, details } = searchResult;

  const buttonAppearance = (() => {
    switch (purchaseStatus) {
      case 'processing':
        return {
          text: 'REGISTRANDO...',
          className: 'bg-radar-amber animate-pulse',
          disabled: true,
        };
      case 'success':
        return {
          text: '¡VUELO REGISTRADO!',
          className: 'bg-radar-blue',
          disabled: true,
        };
      case 'idle':
      default:
        return {
          text: 'COMPRAR BOLETO',
          className: 'bg-radar-green hover:bg-white',
          disabled: false,
        };
    }
  })();

  return (
    <div className="p-4 animate-fadeIn">
      {route === null ? (
        <div className="p-4 text-center text-radar-amber">
          <p>No se encontraron vuelos directos o de conexión para la ruta seleccionada.</p>
        </div>
      ) : (
        <div>
          <h3 className="text-lg font-orbitron text-radar-blue mb-3">Ruta Óptima Encontrada</h3>
          <div className="mb-4">
            <p className="text-radar-green font-bold text-sm">RUTA</p>
            <p className="text-lg font-semibold">{route.path.join(' → ')}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-radar-green font-bold text-sm">COSTE TOTAL</p>
              <p className="text-lg font-semibold">${route.cost.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-radar-green font-bold text-sm">DURACIÓN TOTAL</p>
              <p className="text-lg font-semibold">{formatDuration(route.duration)}</p>
            </div>
          </div>
          <button
            onClick={handlePurchase}
            disabled={buttonAppearance.disabled}
            className={`w-full text-radar-bg font-bold py-2 px-4 rounded-md focus:outline-none focus:shadow-outline transition-all duration-300 font-orbitron tracking-wider ${buttonAppearance.disabled ? 'cursor-not-allowed' : 'transform hover:scale-105'} ${buttonAppearance.className}`}
          >
            {buttonAppearance.text}
          </button>
        </div>
      )}
      
      <div className="mt-6">
        <details className="group">
          <summary className="font-orbitron text-radar-blue cursor-pointer list-none flex justify-between items-center">
            Resumen de Cálculo de Dijkstra
            <span className="text-radar-green transition-transform duration-300 group-open:rotate-90">▶</span>
          </summary>
          <div className="mt-3 text-sm overflow-x-auto">
            <div className="text-gray-300 text-base mb-4 p-4 bg-black/30 rounded-md border border-radar-blue/20">
              <p className="mb-4">
                Esta tabla desglosa el resultado del algoritmo, mostrando la ruta más eficiente desde el aeropuerto de origen seleccionado a todos los demás en la red:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2 text-gray-400 text-sm">
                <li><strong className="text-radar-green font-semibold">Costo Mínimo:</strong> El precio acumulado más bajo encontrado para llegar a ese aeropuerto.</li>
                <li><strong className="text-radar-green font-semibold">Duración:</strong> El tiempo de vuelo total correspondiente a la ruta de menor costo.</li>
                <li><strong className="text-radar-green font-semibold">Vía:</strong> El aeropuerto anterior (el "paso" previo) en la ruta más económica.</li>
              </ul>
            </div>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black/30">
                  <th className="border border-radar-blue/30 p-2 text-left text-radar-green">Aeropuerto</th>
                  <th className="border border-radar-blue/30 p-2 text-left text-radar-green">Costo Mín.</th>
                  <th className="border border-radar-blue/30 p-2 text-left text-radar-green">Duración</th>
                  <th className="border border-radar-blue/30 p-2 text-left text-radar-green">Vía</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(details.costs).sort().map(code => (
                  <tr key={code} className="odd:bg-black/10">
                    <td className="border border-radar-blue/30 p-2 font-mono">{code}</td>
                    <td className="border border-radar-blue/30 p-2 font-mono">{details.costs[code] === Infinity ? 'Inalcanzable' : `$${details.costs[code].toLocaleString()}`}</td>
                    <td className="border border-radar-blue/30 p-2 font-mono">{formatDuration(details.durations[code])}</td>
                    <td className="border border-radar-blue/30 p-2 font-mono">{details.parents[code] || '---'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
};

export default FlightResults;