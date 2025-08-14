import { useState } from 'react';
import { fetchWeatherData } from '../services/weatherService';

const useWeatherData = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (city = '') => {
    setLoading(true);
    setError('');
    
    try {
      const data = await fetchWeatherData(city);
      setWeather(data.current);
      setForecast(data.forecast);
    } catch (err) {
      setError('Unable to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  return { weather, forecast, loading, error, fetchWeather };
};

export default useWeatherData;