// weatherService.js - Fixed version without process.env issues

// For development, use mock data
// For production with real API, uncomment the API sections

const mockData = {
  locations: {
    'london': {
      location: 'London, UK',
      temperature: 18,
      condition: 'cloudy',
      humidity: 78,
      windSpeed: 15,
      pressure: 1013,
      uvIndex: 3,
      visibility: 8,
      feelsLike: 20,
    },
    'tokyo': {
      location: 'Tokyo, Japan',
      temperature: 28,
      condition: 'sunny',
      humidity: 60,
      windSpeed: 8,
      pressure: 1020,
      uvIndex: 7,
      visibility: 12,
      feelsLike: 31,
    },
    'new york': {
      location: 'New York, USA',
      temperature: 22,
      condition: 'rainy',
      humidity: 85,
      windSpeed: 18,
      pressure: 1008,
      uvIndex: 2,
      visibility: 6,
      feelsLike: 24,
    },
  },
  forecast: [
    { day: 'Today', high: 26, low: 19, condition: 'sunny', humidity: 65, wind: 12 },
    { day: 'Thu', high: 23, low: 16, condition: 'cloudy', humidity: 72, wind: 15 },
    { day: 'Fri', high: 21, low: 14, condition: 'rainy', humidity: 85, wind: 18 },
    { day: 'Sat', high: 25, low: 17, condition: 'sunny', humidity: 58, wind: 10 },
    { day: 'Sun', high: 27, low: 20, condition: 'sunny', humidity: 62, wind: 8 },
    { day: 'Mon', high: 22, low: 15, condition: 'cloudy', humidity: 75, wind: 14 },
    { day: 'Tue', high: 20, low: 13, condition: 'rainy', humidity: 88, wind: 20 }
  ]
};

export const fetchWeatherData = async (city = '') => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  // For real API integration, uncomment below and add your API key
  /*
  const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key
  const BASE_URL = 'https://api.openweathermap.org/data/2.5';
  
  try {
    const currentWeather = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const currentData = await currentWeather.json();
    
    const forecast = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );
    const forecastData = await forecast.json();

    return {
      current: {
        location: `${currentData.name}, ${currentData.sys.country}`,
        temperature: Math.round(currentData.main.temp),
        condition: currentData.weather[0].main.toLowerCase(),
        humidity: currentData.main.humidity,
        windSpeed: Math.round(currentData.wind.speed * 3.6),
        pressure: currentData.main.pressure,
        uvIndex: 0, // Requires separate UV API call
        visibility: Math.round(currentData.visibility / 1000),
        feelsLike: Math.round(currentData.main.feels_like),
      },
      forecast: forecastData.list.slice(0, 7).map((item, index) => ({
        day: index === 0 ? 'Today' : new Date(item.dt * 1000).toLocaleDateString('en', { weekday: 'short' }),
        high: Math.round(item.main.temp_max),
        low: Math.round(item.main.temp_min),
        condition: item.weather[0].main.toLowerCase(),
        humidity: item.main.humidity,
        wind: Math.round(item.wind.speed * 3.6),
      }))
    };
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
  */

  // Return mock data for demo
  const cityKey = city.toLowerCase() || 'london';
  const weatherData = mockData.locations[cityKey] || {
    location: city || 'Unknown Location',
    temperature: 24,
    condition: 'sunny',
    humidity: 65,
    windSpeed: 12,
    pressure: 1015,
    uvIndex: 6,
    visibility: 10,
    feelsLike: 26,
  };

  return {
    current: weatherData,
    forecast: mockData.forecast
  };
};

export const fetchWeatherByCoords = async (lat, lon) => {
  // For geolocation-based weather
  return fetchWeatherData('Current Location');
};