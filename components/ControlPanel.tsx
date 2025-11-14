

import React from 'react';
import type { Airport, SearchResult, Route } from '../types';
import FlightSearch from './FlightSearch';
import FlightResults from './FlightResults';

interface ControlPanelProps {
  airports: Airport[];
  routeResult: SearchResult | undefined;
  isLoading: boolean;
  onSearch: (origin: string, destination: string) => void;
  onPurchaseTicket: (route: Route) => void;
  onClearSearchResults: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  airports,
  routeResult,
  isLoading,
  onSearch,
  onPurchaseTicket,
  onClearSearchResults,
}) => {
  return (
    <div className="h-full bg-panel-bg border-2 border-radar-blue/30 rounded-lg shadow-lg shadow-radar-blue/10 flex flex-col backdrop-blur-sm overflow-y-auto">
      <FlightSearch airports={airports} onSearch={onSearch} isLoading={isLoading} />
      <FlightResults 
        searchResult={routeResult} 
        onPurchaseTicket={onPurchaseTicket} 
        onClearSearchResults={onClearSearchResults} 
      />
    </div>
  );
};

export default ControlPanel;