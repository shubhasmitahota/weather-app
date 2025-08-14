import React, { useEffect } from 'react';
import AnimatedBackground from './Component/AnimatedBackground';
import WeatherCard from './Component/WeatherCard';
import WeatherSearch from './Component/WeatherSearch';
import WeatherForecast from './Component/WeatherForecast';
import LoadingSpinner from './Component/LoadingSpinner';
import ErrorMessage from './Component/ErrorMessage';
import useWeatherData from './hooks/useWeatherData';

const SkyWatchWeatherApp = () => {
  const { weather, forecast, loading, error, fetchWeather } = useWeatherData();

  useEffect(() => {
    fetchWeather();
  }, []);

  const getBackgroundGradient = () => {
    if (weather) {
      switch (weather.condition) {
        case 'sunny': return 'from-orange-300 via-yellow-400 to-amber-500';
        case 'cloudy': return 'from-gray-400 via-slate-500 to-gray-600';
        case 'rainy': return 'from-blue-500 via-indigo-600 to-purple-700';
        case 'snowy': return 'from-blue-200 via-cyan-300 to-blue-400';
        default: return 'from-blue-400 via-purple-500 to-indigo-600';
      }
    }
    return 'from-blue-400 via-purple-500 to-indigo-600';
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} transition-all duration-1000 relative`}>
      <AnimatedBackground weatherType={weather?.condition || 'default'} />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              SkyWatch
            </h1>
            <p className="text-white/80 text-xl">Your personal weather companion</p>
          </div>

          <WeatherSearch onSearch={fetchWeather} loading={loading} />

          {loading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && weather && (
            <div className="space-y-8">
              <WeatherCard weather={weather} />
              <WeatherForecast forecast={forecast} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkyWatchWeatherApp;