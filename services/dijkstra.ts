
import type { Airport, Flight, Route, SearchResult } from '../types';

export const findShortestPath = (airports: Airport[], flights: Flight[], startCode: string, endCode: string): SearchResult => {
  const graph: { [key: string]: { [key: string]: { cost: number; duration: number } } } = {};
  
  flights.forEach(flight => {
    if (!graph[flight.from]) graph[flight.from] = {};
    graph[flight.from][flight.to] = { cost: flight.cost, duration: flight.duration };
  });

  const costs: { [key: string]: number } = {};
  const durations: { [key: string]: number } = {};
  const parents: { [key: string]: string | null } = {};
  const processed: string[] = [];

  const airportCodes = new Set(airports.map(a => a.code));
  flights.forEach(f => {
    airportCodes.add(f.from);
    airportCodes.add(f.to);
  });
  
  airportCodes.forEach(node => {
    costs[node] = Infinity;
    durations[node] = Infinity;
    parents[node] = null;
  });

  costs[startCode] = 0;
  durations[startCode] = 0;

  let node = findLowestCostNode(costs, processed);

  while (node) {
    const cost = costs[node];
    const duration = durations[node];
    const neighbors = graph[node];

    if (neighbors) {
      Object.keys(neighbors).forEach(neighbor => {
        const newCost = cost + neighbors[neighbor].cost;
        if (costs[neighbor] > newCost) {
          costs[neighbor] = newCost;
          durations[neighbor] = duration + neighbors[neighbor].duration;
          parents[neighbor] = node;
        }
      });
    }

    processed.push(node);
    node = findLowestCostNode(costs, processed);
  }

  const finalRoute: Route | null = (() => {
    if (costs[endCode] === Infinity) {
      return null;
    }

    const path: string[] = [];
    let current: string | null = endCode;
    while (current) {
      path.unshift(current);
      current = parents[current];
    }

    if (path[0] !== startCode) {
      return null;
    }
    
    return {
      path,
      cost: costs[endCode],
      duration: durations[endCode],
    };
  })();
  
  return {
    route: finalRoute,
    details: { costs, durations, parents },
  };
};

const findLowestCostNode = (costs: { [key:string]: number }, processed: string[]): string | null => {
  return Object.keys(costs).reduce((lowest: string | null, node: string) => {
    if ((lowest === null || costs[node] < costs[lowest]) && !processed.includes(node)) {
      lowest = node;
    }
    return lowest;
  }, null);
};
