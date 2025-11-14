
export interface Airport {
  code: string;
  name: string;
  x: number; // For radar positioning (percentage)
  y: number; // For radar positioning (percentage)
}

export interface Flight {
  from: string;
  to: string;
  flightNumber: string;
  cost: number;
  duration: number; // in minutes
}

export interface Route {
  path: string[];
  cost: number;
  duration: number;
}

export interface Aircraft {
  id: string;
  flightNumber: string;
  from: Airport;
  to: Airport;
  progress: number; // 0 to 100
  status: 'in-flight' | 'landing' | 'landed';
}

export interface DijkstraDetails {
  costs: { [key: string]: number };
  durations: { [key: string]: number };
  parents: { [key: string]: string | null };
}

export interface SearchResult {
  route: Route | null;
  details: DijkstraDetails;
}
