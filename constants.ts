import type { Airport, Flight } from './types';

export const AIRPORTS: Airport[] = [
  { code: 'LAX', name: 'Aeropuerto Internacional de Los Ángeles', x: 15, y: 40 },
  { code: 'JFK', name: 'Aeropuerto Internacional John F. Kennedy', x: 25, y: 35 },
  { code: 'LHR', name: 'Aeropuerto de Londres-Heathrow', x: 48, y: 25 },
  { code: 'FRA', name: 'Aeropuerto de Fráncfort del Meno', x: 55, y: 30 },
  { code: 'DXB', name: 'Aeropuerto Internacional de Dubái', x: 70, y: 55 },
  { code: 'SIN', name: 'Aeropuerto Internacional de Singapur', x: 85, y: 80 },
  { code: 'HND', name: 'Aeropuerto Internacional de Haneda (Tokio)', x: 90, y: 45 },
  { code: 'SYD', name: 'Aeropuerto de Sídney', x: 95, y: 95 },
  { code: 'GRU', name: 'Aeropuerto Internacional de São Paulo-Guarulhos', x: 30, y: 85 },
  { code: 'JNB', name: 'Aeropuerto Internacional O. R. Tambo (Johannesburgo)', x: 60, y: 90 },
  { code: 'PEK', name: 'Aeropuerto Internacional de Pekín-Capital', x: 88, y: 35 },
];

export const FLIGHTS: Flight[] = [
  // Rutas Transatlánticas
  { from: 'JFK', to: 'LHR', flightNumber: 'BA112', cost: 1200, duration: 420 },
  { from: 'LHR', to: 'JFK', flightNumber: 'BA113', cost: 1250, duration: 480 },
  { from: 'JFK', to: 'FRA', flightNumber: 'LH401', cost: 1300, duration: 450 },
  { from: 'FRA', to: 'JFK', flightNumber: 'LH400', cost: 1350, duration: 510 },
  { from: 'JFK', to: 'GRU', flightNumber: 'AA951', cost: 950, duration: 600 },
  { from: 'GRU', to: 'JFK', flightNumber: 'AA950', cost: 980, duration: 580 },

  // Rutas Transpacíficas
  { from: 'LAX', to: 'HND', flightNumber: 'NH105', cost: 1800, duration: 720 },
  { from: 'HND', to: 'LAX', flightNumber: 'NH106', cost: 1850, duration: 600 },
  { from: 'LAX', to: 'SYD', flightNumber: 'QF12', cost: 2100, duration: 900 },
  { from: 'SYD', to: 'LAX', flightNumber: 'QF11', cost: 2150, duration: 840 },
  
  // Rutas Europa - Asia/Oriente Medio
  { from: 'LHR', to: 'DXB', flightNumber: 'EK002', cost: 900, duration: 420 },
  { from: 'DXB', to: 'LHR', flightNumber: 'EK001', cost: 950, duration: 450 },
  { from: 'FRA', to: 'HND', flightNumber: 'NH204', cost: 1600, duration: 690 },
  { from: 'HND', to: 'FRA', flightNumber: 'NH203', cost: 1650, duration: 720 },
  { from: 'LHR', to: 'PEK', flightNumber: 'BA039', cost: 1400, duration: 600 },
  { from: 'PEK', to: 'LHR', flightNumber: 'BA038', cost: 1450, duration: 630 },
  
  // Rutas Europa - África/Sudamérica
  { from: 'LHR', to: 'JNB', flightNumber: 'BA055', cost: 1100, duration: 660 },
  { from: 'JNB', to: 'LHR', flightNumber: 'BA054', cost: 1150, duration: 690 },
  { from: 'FRA', to: 'GRU', flightNumber: 'LH506', cost: 1000, duration: 720 },
  { from: 'GRU', to: 'FRA', flightNumber: 'LH507', cost: 1050, duration: 700 },

  // Rutas Intra-Asia/Oceanía
  { from: 'DXB', to: 'SIN', flightNumber: 'SQ495', cost: 700, duration: 450 },
  { from: 'SIN', to: 'DXB', flightNumber: 'SQ494', cost: 720, duration: 420 },
  { from: 'HND', to: 'SIN', flightNumber: 'JL037', cost: 800, duration: 450 },
  { from: 'SIN', to: 'HND', flightNumber: 'JL036', cost: 820, duration: 420 },
  { from: 'HND', to: 'PEK', flightNumber: 'NH961', cost: 500, duration: 240 },
  { from: 'PEK', to: 'HND', flightNumber: 'NH962', cost: 520, duration: 220 },
  { from: 'SIN', to: 'SYD', flightNumber: 'SQ231', cost: 600, duration: 480 },
  { from: 'SYD', to: 'SIN', flightNumber: 'SQ222', cost: 630, duration: 500 },
  
  // Rutas Domésticas (EE. UU.)
  { from: 'LAX', to: 'JFK', flightNumber: 'UA240', cost: 450, duration: 330 },
  { from: 'JFK', to: 'LAX', flightNumber: 'UA241', cost: 480, duration: 360 },
  
  // Conexiones adicionales para un grafo más robusto
  { from: 'LHR', to: 'LAX', flightNumber: 'VS023', cost: 1400, duration: 660 },
  { from: 'LAX', to: 'LHR', flightNumber: 'VS024', cost: 1450, duration: 630 },
  { from: 'DXB', to: 'JFK', flightNumber: 'EK201', cost: 1500, duration: 840 },
  { from: 'JFK', to: 'DXB', flightNumber: 'EK202', cost: 1550, duration: 780 },
  { from: 'DXB', to: 'JNB', flightNumber: 'EK763', cost: 550, duration: 480 },
  { from: 'JNB', to: 'DXB', flightNumber: 'EK764', cost: 580, duration: 450 },
];