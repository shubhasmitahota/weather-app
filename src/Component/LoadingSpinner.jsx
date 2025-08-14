import React from 'react';
import { Sun } from 'lucide-react';

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="relative">
      <div className="w-16 h-16 border-4 border-white/20 rounded-full animate-spin border-t-white"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <Sun className="w-6 h-6 text-yellow-300 animate-pulse" />
      </div>
    </div>
    <div className="ml-4 text-white/80">Fetching weather data...</div>
  </div>
);

export default LoadingSpinner;