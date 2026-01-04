import { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import { useLanguage } from './i18n/LanguageContext';
import { dayNameKeys, weatherDescriptionKeys } from './i18n/translations';
import type { 
  WeatherData, 
  HourlyForecast as HourlyForecastType, 
  DailyForecast as DailyForecastType
} from './types/weather';

const weatherCodeMap: Record<number, { description: string; icon: string }> = {
  0: { description: 'clear sky', icon: '01d' },
  1: { description: 'few clouds', icon: '02d' },
  2: { description: 'scattered clouds', icon: '03d' },
  3: { description: 'overcast clouds', icon: '04d' },
  45: { description: 'fog', icon: '50d' },
  48: { description: 'fog', icon: '50d' },
  51: { description: 'light intensity drizzle', icon: '09d' },
  53: { description: 'drizzle', icon: '09d' },
  55: { description: 'drizzle', icon: '09d' },
  61: { description: 'light rain', icon: '10d' },
  63: { description: 'moderate rain', icon: '10d' },
  65: { description: 'heavy intensity rain', icon: '10d' },
  71: { description: 'light snow', icon: '13d' },
  73: { description: 'snow', icon: '13d' },
  75: { description: 'snow', icon: '13d' },
  77: { description: 'snow', icon: '13d' },
  80: { description: 'shower rain', icon: '09d' },
  81: { description: 'shower rain', icon: '09d' },
  82: { description: 'shower rain', icon: '09d' },
  85: { description: 'snow', icon: '13d' },
  86: { description: 'snow', icon: '13d' },
  95: { description: 'thunderstorm', icon: '11d' },
  96: { description: 'thunderstorm', icon: '11d' },
  99: { description: 'thunderstorm', icon: '11d' },
};

function App() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecastType[]>([]);
  const [dailyForecast, setDailyForecast] = useState<DailyForecastType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev: boolean) => !prev);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'fa' : 'en');
  };

  useEffect(() => {
    if (currentWeather) {
      const icon = currentWeather.weather[0]?.icon || '01d';
      const isNight = icon.endsWith('n');
      const isRainy = ['09', '10', '11'].some(code => icon.startsWith(code));
      const isCloudy = ['03', '04', '50'].some(code => icon.startsWith(code));

      document.body.classList.remove('night', 'cloudy', 'rainy');
      
      if (isNight) {
        document.body.classList.add('night');
      } else if (isRainy) {
        document.body.classList.add('rainy');
      } else if (isCloudy) {
        document.body.classList.add('cloudy');
      }
    }
  }, [currentWeather]);

  const getWeatherInfo = (code: number, isNight: boolean) => {
    const info = weatherCodeMap[code] || weatherCodeMap[0];
    return {
      description: info.description,
      icon: isNight ? info.icon.replace('d', 'n') : info.icon
    };
  };

  const fetchWeatherData = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      
      if (!geoResponse.ok) {
        throw new Error(t.fetchError);
      }

      const geoData = await geoResponse.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(t.cityNotFound);
      }

      const location = geoData.results[0];
      const { latitude, longitude, name, country_code, timezone } = location;

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=${encodeURIComponent(timezone)}&forecast_days=7`
      );

      if (!weatherResponse.ok) {
        throw new Error(t.fetchError);
      }

      const weatherData = await weatherResponse.json();
      const current = weatherData.current;
      const hourly = weatherData.hourly;
      const daily = weatherData.daily;

      const now = new Date();
      const currentHour = now.getHours();
      const isNight = currentHour < 6 || currentHour >= 18;
      
      const weatherInfo = getWeatherInfo(current.weather_code, isNight);

      const currentWeatherData: WeatherData = {
        coord: { lon: longitude, lat: latitude },
        weather: [{
          id: current.weather_code,
          main: weatherInfo.description,
          description: weatherInfo.description,
          icon: weatherInfo.icon
        }],
        main: {
          temp: current.temperature_2m,
          feels_like: current.apparent_temperature,
          temp_min: daily.temperature_2m_min[0],
          temp_max: daily.temperature_2m_max[0],
          pressure: Math.round(current.surface_pressure),
          humidity: current.relative_humidity_2m
        },
        visibility: 10000,
        wind: {
          speed: current.wind_speed_10m / 3.6,
          deg: current.wind_direction_10m
        },
        clouds: { all: 0 },
        dt: Math.floor(Date.now() / 1000),
        sys: {
          country: country_code,
          sunrise: Math.floor(new Date(daily.sunrise[0]).getTime() / 1000),
          sunset: Math.floor(new Date(daily.sunset[0]).getTime() / 1000)
        },
        timezone: 0,
        name: name
      };

      setCurrentWeather(currentWeatherData);

      const hourlyData: HourlyForecastType[] = [];
      const currentHourIndex = hourly.time.findIndex((time: string) => {
        const hour = new Date(time);
        return hour >= now;
      });

      const locale = language === 'fa' ? 'fa-IR' : 'en-US';

      for (let i = currentHourIndex; i < Math.min(currentHourIndex + 8, hourly.time.length); i++) {
        const time = new Date(hourly.time[i]);
        const hour = time.getHours();
        const isHourNight = hour < 6 || hour >= 18;
        const hourWeatherInfo = getWeatherInfo(hourly.weather_code[i], isHourNight);
        
        hourlyData.push({
          time: time.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' }),
          temp: hourly.temperature_2m[i],
          icon: hourWeatherInfo.icon,
          description: hourWeatherInfo.description,
          pop: (hourly.precipitation_probability[i] || 0) / 100
        });
      }
      setHourlyForecast(hourlyData);

      const dailyData: DailyForecastType[] = [];
      for (let i = 0; i < Math.min(5, daily.time.length); i++) {
        const date = new Date(daily.time[i]);
        const dayWeatherInfo = getWeatherInfo(daily.weather_code[i], false);
        const englishDayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        const dayKey = dayNameKeys[englishDayName];
        const dayName = dayKey ? t[dayKey] : englishDayName;

        dailyData.push({
          date: date.toLocaleDateString(locale),
          dayName,
          tempMax: daily.temperature_2m_max[i],
          tempMin: daily.temperature_2m_min[i],
          icon: dayWeatherInfo.icon,
          description: dayWeatherInfo.description,
          humidity: 0,
          pop: (daily.precipitation_probability_max[i] || 0) / 100
        });
      }
      setDailyForecast(dailyData);

    } catch (err) {
      const message = err instanceof Error ? err.message : t.unknownError;
      setError(message);
      setCurrentWeather(null);
      setHourlyForecast([]);
      setDailyForecast([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getWeatherDescription = (description: string) => {
    const key = weatherDescriptionKeys[description];
    return key ? t[key] : description;
  };

  return (
    <div className={`app ${isRTL ? 'rtl' : 'ltr'}`}>
      <header className="app-header">
        <div className="header-controls">
          <button 
            className="theme-toggle"
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? t.enableLightMode : t.enableDarkMode}
          >
            {isDarkMode ? (
              <svg className="theme-icon sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg className="theme-icon moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
          
          <button 
            className="language-toggle"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? t.switchToFarsi : t.switchToEnglish}
          >
            <svg className="language-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            <span className="language-text">{language === 'en' ? 'فا' : 'EN'}</span>
          </button>
        </div>
        
        <div className="app-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFD93D"/>
                  <stop offset="100%" stopColor="#FF9500"/>
                </linearGradient>
                <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff"/>
                  <stop offset="100%" stopColor="#e0e0e0"/>
                </linearGradient>
              </defs>
              <circle cx="22" cy="22" r="12" fill="url(#sunGradient)"/>
              <path d="M32 30c-2-4-6-7-11-7-7 0-13 6-13 13s6 13 13 13h26c6 0 10-4 10-10s-4-10-10-10c-1 0-2 0-3 0.5-2-5-7-9.5-13-9.5" fill="url(#cloudGradient)"/>
            </svg>
          </div>
          <h1 className="app-title">{t.appTitle}</h1>
        </div>
        <p className="app-subtitle">{t.appSubtitle}</p>
      </header>

      <SearchBar onSearch={fetchWeatherData} isLoading={isLoading} />

      <main className="app-main">
        {error && (
          <div className="error-message">
            <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <div className="error-text">
              <p className="error-title">{t.error}</p>
              <p className="error-description">{error}</p>
            </div>
            <button className="error-close" onClick={() => setError(null)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        )}

        {isLoading && (
          <div className="loading-state">
            <div className="loading-spinner-large"></div>
            <p className="loading-text">{t.loading}</p>
          </div>
        )}

        {!isLoading && !currentWeather && !error && (
          <div className="welcome-state">
            <div className="welcome-icon">
              <svg viewBox="0 0 120 120" fill="none">
                <defs>
                  <linearGradient id="welcomeSun" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFD93D"/>
                    <stop offset="100%" stopColor="#FF9500"/>
                  </linearGradient>
                  <linearGradient id="welcomeCloud" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.9)"/>
                    <stop offset="100%" stopColor="rgba(255,255,255,0.7)"/>
                  </linearGradient>
                </defs>
                <circle cx="40" cy="35" r="20" fill="url(#welcomeSun)"/>
                <ellipse cx="75" cy="70" rx="35" ry="22" fill="url(#welcomeCloud)"/>
                <ellipse cx="50" cy="75" rx="28" ry="18" fill="url(#welcomeCloud)"/>
                <ellipse cx="35" cy="80" rx="22" ry="15" fill="url(#welcomeCloud)"/>
              </svg>
            </div>
            <h2 className="welcome-title">{t.welcomeTitle}</h2>
            <p className="welcome-description">{t.welcomeDescription}</p>
          </div>
        )}

        {currentWeather && !isLoading && (
          <div className="weather-content">
            <CurrentWeather 
              data={currentWeather} 
              getWeatherDescription={getWeatherDescription}
            />
            
            <div className="forecasts-grid">
              {hourlyForecast.length > 0 && (
                <HourlyForecast 
                  data={hourlyForecast} 
                  getWeatherDescription={getWeatherDescription}
                />
              )}
              
              {dailyForecast.length > 0 && (
                <DailyForecast 
                  data={dailyForecast} 
                  getWeatherDescription={getWeatherDescription}
                />
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>
          {t.dataFrom} <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
        </p>
      </footer>
    </div>
  );
}

export default App;
