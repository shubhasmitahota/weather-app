import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import SkyWatchWeatherApp from './WeatherApp.jsx';  
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SkyWatchWeatherApp />  
  </StrictMode>
);