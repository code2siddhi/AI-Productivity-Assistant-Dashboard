import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Thermometer } from 'lucide-react';

function WeatherWidget() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        // Replace 'YOUR_API_KEY' with actual OpenWeatherMap API key
        const API_KEY = 'demo_key'; // Use your actual API key
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${API_KEY}&units=metric`
        );
        
        if (response.ok) {
          const data = await response.json();
          setWeather({
            location: data.name,
            temperature: Math.round(data.main.temp),
            condition: data.weather[0].main.toLowerCase(),
            humidity: data.main.humidity
          });
        } else {
          // Fallback to mock data if API fails
          setWeather({
            location: 'Demo City',
            temperature: 22,
            condition: 'sunny',
            humidity: 65
          });
        }
      } catch (error) {
        // Fallback to mock data on error
        setWeather({
          location: 'Demo City',
          temperature: 22,
          condition: 'sunny',
          humidity: 65
        });
      }
      setLoading(false);
    };
    
    fetchWeather();
  }, []);

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny': return <Sun className="h-8 w-8 text-yellow-500" />;
      case 'cloudy': return <Cloud className="h-8 w-8 text-gray-500" />;
      case 'rainy': return <CloudRain className="h-8 w-8 text-blue-500" />;
      default: return <Sun className="h-8 w-8 text-yellow-500" />;
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{weather.location}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {weather.temperature}°C
          </p>
          <div className="flex items-center mt-2 text-sm text-gray-600 dark:text-gray-400">
            <Thermometer className="h-4 w-4 mr-1" />
            Humidity: {weather.humidity}%
          </div>
        </div>
        {getWeatherIcon(weather.condition)}
      </div>
    </div>
  );
}

export default WeatherWidget;