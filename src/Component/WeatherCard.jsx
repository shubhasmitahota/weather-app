import React from 'react';
import { Sun, Cloud, CloudRain } from 'lucide-react';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const getWeatherIcon = (condition) => {
    const iconProps = { className: "w-16 h-16 drop-shadow-lg" };
    switch (condition) {
      case 'sunny': return <Sun {...iconProps} className="w-16 h-16 text-yellow-300 drop-shadow-lg" />;
      case 'cloudy': return <Cloud {...iconProps} className="w-16 h-16 text-gray-300 drop-shadow-lg" />;
      case 'rainy': return <CloudRain {...iconProps} className="w-16 h-16 text-blue-300 drop-shadow-lg" />;
      default: return <Sun {...iconProps} className="w-16 h-16 text-yellow-300 drop-shadow-lg" />;
    }
  };

  const getBackgroundGradient = (condition) => {
    switch (condition) {
      case 'sunny': return 'from-orange-400 via-yellow-400 to-amber-500';
      case 'cloudy': return 'from-gray-400 via-slate-500 to-gray-600';
      case 'rainy': return 'from-blue-500 via-indigo-600 to-purple-700';
      case 'snowy': return 'from-blue-200 via-cyan-300 to-blue-400';
      default: return 'from-blue-400 via-purple-500 to-indigo-600';
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${getBackgroundGradient(weather.condition)} p-8 shadow-2xl backdrop-blur-xl border border-white/20 mb-8`}>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{weather.location}</h2>
            <p className="text-white/80 capitalize text-lg">{weather.condition}</p>
          </div>
          {getWeatherIcon(weather.condition)}
        </div>
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-7xl font-light text-white mb-2">
              {weather.temperature}°
            </div>
            <div className="text-white/80">
              Feels like {weather.feelsLike}°C
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-white/70 text-sm mb-1">Humidity</div>
            <div className="text-2xl font-semibold text-white">{weather.humidity}%</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-white/70 text-sm mb-1">Wind</div>
            <div className="text-2xl font-semibold text-white">{weather.windSpeed} km/h</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-white/70 text-sm mb-1">Pressure</div>
            <div className="text-2xl font-semibold text-white">{weather.pressure} mb</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-white/70 text-sm mb-1">UV Index</div>
            <div className="text-2xl font-semibold text-white">{weather.uvIndex}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;