

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Login from './components/Login';
import Radar from './components/Radar';
import ControlPanel from './components/ControlPanel';
import ActiveFlights from './components/ActiveFlights';
import { AIRPORTS, FLIGHTS } from './constants';
// FIX: Imported the Airport type to fix 'Cannot find name' errors.
import type { Aircraft, SearchResult, Airport, Route } from './types';
import { findShortestPath } from './services/dijkstra';
import { generateFlightStatus } from './services/geminiService';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeAircrafts, setActiveAircrafts] = useState<Aircraft[]>([]);
  const [routeResult, setRouteResult] = useState<SearchResult | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedAircraft, setSelectedAircraft] = useState<Aircraft | null>(null);
  const [statusReport, setStatusReport] = useState<string>('');
  const [isReportLoading, setIsReportLoading] = useState<boolean>(false);
  
  const animationFrameId = useRef<number>();

  const initializeAircrafts = useCallback(() => {
    // Mantener los primeros 5 vuelos programados
    const initialScheduledAircrafts: Aircraft[] = FLIGHTS.slice(0, 5).map((flight, index) => {
      const fromAirport = AIRPORTS.find(a => a.code === flight.from);
      const toAirport = AIRPORTS.find(a => a.code === flight.to);
      if (!fromAirport || !toAirport) return null;

      return {
        id: `ac-${index}-${Date.now()}`,
        flightNumber: flight.flightNumber,
        from: fromAirport,
        to: toAirport,
        progress: Math.random() * 80, // Empezar en un progreso aleatorio
        status: 'in-flight',
      };
    }).filter((a): a is Aircraft => a !== null);

    // Generar 10 vuelos aleatorios adicionales
    const additionalRandomAircrafts: Aircraft[] = [];
    const scheduledCount = initialScheduledAircrafts.length;

    for (let i = 0; i < 10; i++) {
      let fromAirport: Airport;
      let toAirport: Airport;

      do {
        fromAirport = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
        toAirport = AIRPORTS[Math.floor(Math.random() * AIRPORTS.length)];
      } while (fromAirport.code === toAirport.code);

      const flightNumber = `RND-${Math.floor(Math.random() * 900) + 100}`;
      
      additionalRandomAircrafts.push({
        id: `ac-${scheduledCount + i}-${Date.now()}`,
        flightNumber: flightNumber,
        from: fromAirport,
        to: toAirport,
        progress: Math.random() * 80,
        status: 'in-flight',
      });
    }

    setActiveAircrafts([...initialScheduledAircrafts, ...additionalRandomAircrafts]);
  }, []);
  
  useEffect(() => {
    if (isLoggedIn) {
      initializeAircrafts();
    }
  }, [isLoggedIn, initializeAircrafts]);

  const gameLoop = useCallback(() => {
    setActiveAircrafts(prevAircrafts => {
      return prevAircrafts.map(ac => {
        if (ac.status === 'in-flight') {
          let newProgress = ac.progress + 0.05;
          if (newProgress >= 100) {
            newProgress = 100;
            return { ...ac, progress: newProgress, status: 'landed' };
          }
          return { ...ac, progress: newProgress };
        }
        return ac;
      }).filter(ac => ac.status !== 'landed');
    });

    animationFrameId.current = requestAnimationFrame(gameLoop);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      animationFrameId.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isLoggedIn, gameLoop]);
  
  useEffect(() => {
    const fetchStatus = async () => {
        if (selectedAircraft) {
            setIsReportLoading(true);
            setStatusReport('');
            const report = await generateFlightStatus(selectedAircraft);
            setStatusReport(report);
            setIsReportLoading(false);
        }
    };
    fetchStatus();
  }, [selectedAircraft]);

  const handleLogin = () => setIsLoggedIn(true);

  const handleSearch = (origin: string, destination: string) => {
    setIsLoading(true);
    
    setTimeout(() => { // Simulate network delay
      const result = findShortestPath(AIRPORTS, FLIGHTS, origin, destination);
      setRouteResult(result);
      setIsLoading(false);
    }, 1000);
  };

  const handleLandAircraft = (aircraftId: string) => {
    setActiveAircrafts(prev =>
      prev.map(ac => (ac.id === aircraftId && ac.status === 'in-flight' ? { ...ac, status: 'landing' } : ac))
    );
    setTimeout(() => {
      setActiveAircrafts(prev => prev.map(ac => ac.id === aircraftId ? {...ac, status: 'landed' } : ac));
    }, 2000); // Duración de la animación: 2s
  };
  
  const handleSelectAircraft = (aircraft: Aircraft) => {
    setSelectedAircraft(aircraft);
  }

  const handlePurchaseTicket = (route: Route) => {
    const fromAirport = AIRPORTS.find(a => a.code === route.path[0]);
    const toAirport = AIRPORTS.find(a => a.code === route.path[route.path.length - 1]);

    if (!fromAirport || !toAirport) {
      console.error("No se pudieron encontrar los aeropuertos para la ruta comprada.");
      return;
    }

    const newAircraft: Aircraft = {
      id: `ac-purchased-${Date.now()}`,
      flightNumber: `ATC${Math.floor(Math.random() * 900) + 100}`,
      from: fromAirport,
      to: toAirport,
      progress: 0,
      status: 'in-flight',
    };

    setActiveAircrafts(prev => [...prev, newAircraft]);
  };

  const handleClearSearchResults = () => {
    setRouteResult(undefined);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="h-screen w-screen p-4 flex flex-col md:flex-row gap-4 overflow-hidden">
        {selectedAircraft && (
            <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center backdrop-blur-sm" onClick={() => setSelectedAircraft(null)}>
                <div className="bg-panel-bg border border-radar-amber rounded-lg p-6 w-full max-w-lg animate-fadeIn" onClick={(e) => e.stopPropagation()}>
                    <h2 className="text-2xl font-orbitron text-radar-amber mb-4">Estado del Vuelo: {selectedAircraft.flightNumber}</h2>
                    {isReportLoading ? (
                        <div className="text-center">
                            <p className="animate-pulse text-gray-300">Obteniendo reporte de vuelo de los chismes del avion...</p>
                            <p className="text-xl font-orbitron text-radar-green mt-4 animate-pulse">Espere un momento por favor</p>
                        </div>
                    ) : (
                        <p className="whitespace-pre-wrap text-gray-300">{statusReport}</p>
                    )}
                     <button onClick={() => setSelectedAircraft(null)} className="mt-6 bg-radar-amber text-black font-bold py-2 px-4 rounded w-full">
                        Cerrar
                    </button>
                </div>
            </div>
        )}
      <div className="md:w-1/2 h-full flex flex-col">
        <div className="h-1/3 md:h-auto md:flex-shrink-0">
         <ActiveFlights aircrafts={activeAircrafts} onLandAircraft={handleLandAircraft} />
        </div>
        <div className="h-2/3 md:flex-grow">
          <Radar airports={AIRPORTS} aircrafts={activeAircrafts} onSelectAircraft={handleSelectAircraft} />
        </div>
      </div>
      <div className="md:w-1/2 h-full">
        <ControlPanel
          airports={AIRPORTS}
          onSearch={handleSearch}
          routeResult={routeResult}
          isLoading={isLoading}
          onPurchaseTicket={handlePurchaseTicket}
          onClearSearchResults={handleClearSearchResults}
        />
      </div>
    </div>
  );
};

export default App;