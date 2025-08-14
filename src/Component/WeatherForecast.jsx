import React from 'react';
import { Sun, Cloud, CloudRain } from 'lucide-react';

const WeatherForecast = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  const getWeatherIcon = (condition) => {
    const iconProps = { className: "w-8 h-8" };
    switch (condition) {
      case 'sunny': return <Sun {...iconProps} className="w-8 h-8 text-yellow-400" />;
      case 'cloudy': return <Cloud {...iconProps} className="w-8 h-8 text-gray-400" />;
      case 'rainy': return <CloudRain {...iconProps} className="w-8 h-8 text-blue-400" />;
      default: return <Sun {...iconProps} className="w-8 h-8 text-yellow-400" />;
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20">
      <h3 className="text-2xl font-bold text-white mb-6">7-Day Forecast</h3>
      <div className="space-y-4">
        {forecast.map((day, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="text-white font-medium w-16">{day.day}</div>
              {getWeatherIcon(day.condition)}
              <div className="text-white/80 capitalize">{day.condition}</div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-white/70">
              <div className="flex items-center space-x-2">
                <span>💧</span>
                <span>{day.humidity}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>💨</span>
                <span>{day.wind} km/h</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-white font-semibold">{day.high}°</div>
              <div className="text-white/60 text-sm">{day.low}°</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;