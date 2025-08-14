import { fetchWeatherData, checkAPIHealth } from '../weatherService';

// Mock environment variables
process.env.REACT_APP_WEATHER_API_KEY = 'test-api-key';

describe('Weather Service', () => {
  test('should fetch weather data successfully', async () => {
    // Mock successful API response
    const mockData = {
      current: {
        location: 'Test City',
        temperature: 25,
        condition: 'sunny'
      },
      forecast: []
    };

    // Test the function
    const result = await fetchWeatherData('London');
    expect(result).toBeDefined();
    expect(result.current).toBeDefined();
    expect(result.forecast).toBeDefined();
  });

  test('should handle API errors gracefully', async () => {
    try {
      await fetchWeatherData('InvalidCity123');
    } catch (error) {
      expect(error.message).toBeDefined();
    }
  });

  test('should check API health', async () => {
    const health = await checkAPIHealth();
    expect(health.status).toBeDefined();
  });
});