
import React from 'react';
import type { Airport, Aircraft } from '../types';
import AirplaneIcon from './icons/AirplaneIcon';

interface RadarProps {
  airports: Airport[];
  aircrafts: Aircraft[];
  onSelectAircraft: (aircraft: Aircraft) => void;
}

const Radar: React.FC<RadarProps> = ({ airports, aircrafts, onSelectAircraft }) => {

  const calculatePosition = (aircraft: Aircraft) => {
    const startX = aircraft.from.x;
    const startY = aircraft.from.y;
    const endX = aircraft.to.x;
    const endY = aircraft.to.y;

    const currentX = startX + (endX - startX) * (aircraft.progress / 100);
    const currentY = startY + (endY - startY) * (aircraft.progress / 100);

    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;

    return { x: currentX, y: currentY, angle };
  };

  return (
    <div className="w-full h-full bg-radar-bg border-2 border-radar-blue/30 rounded-lg relative overflow-hidden shadow-2xl shadow-radar-blue/10">
      {/* Radar Sweep Animation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-[200%] h-[200%] top-1/2 left-1/2 bg-gradient-to-t from-transparent via-radar-green/20 to-transparent animate-[spin_4s_linear_infinite] origin-center -translate-x-1/2 -translate-y-1/2" />
      </div>
      
      {/* Radar Rings */}
      {['25%', '50%', '75%', '100%'].map((size, i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-radar-green/20 rounded-full"
          style={{ width: size, height: size }}
        />
      ))}
      
      {/* Radar Lines */}
      {[0, 45, 90, 135].map(deg => (
          <div key={deg} className="absolute top-1/2 left-1/2 w-full h-px bg-radar-green/20 origin-left" style={{transform: `rotate(${deg}deg)`}}/>
      ))}

      {/* Airports */}
      {airports.map(airport => (
        <div
          key={airport.code}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
          style={{ left: `${airport.x}%`, top: `${airport.y}%` }}
        >
          <div className="w-2 h-2 bg-radar-blue rounded-full shadow-[0_0_8px_rgba(0,184,255,0.8)]" />
          <span className="text-xs font-bold text-radar-blue mt-1 font-orbitron">{airport.code}</span>
        </div>
      ))}

      {/* Aircrafts */}
      {aircrafts.map(aircraft => {
        if(aircraft.status === 'landed') return null;
        const { x, y, angle } = calculatePosition(aircraft);
        
        const isLanding = aircraft.status === 'landing';
        const animationClass = isLanding ? 'animate-land' : '';
        const transitionClass = isLanding ? '' : 'transition-all duration-100 ease-linear';

        return (
          <div
            key={aircraft.id}
            className={`absolute z-20 ${transitionClass} ${animationClass} cursor-pointer group`}
            style={{ 
              left: `${x}%`, 
              top: `${y}%`,
              '--angle': `${angle}deg`,
              transform: `translate(-50%, -50%) rotate(${angle}deg)`,
            }}
            onClick={() => onSelectAircraft(aircraft)}
          >
            <AirplaneIcon className="w-5 h-5 text-radar-green group-hover:text-radar-amber group-hover:scale-125 transition-all" />
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-max bg-gray-900/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap" style={{transform: `rotate(${-angle}deg)`}}>
              {aircraft.flightNumber}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Radar;