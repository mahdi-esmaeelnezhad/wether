import type { WeatherData } from '../types/weather';
import { useLanguage } from '../i18n/LanguageContext';
import WeatherIcon from './WeatherIcon';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  data: WeatherData;
  getWeatherDescription: (description: string) => string;
}

const CurrentWeather = ({ data, getWeatherDescription }: CurrentWeatherProps) => {
  const { t, language } = useLanguage();
  const description = data.weather[0]?.description || '';
  const translatedDescription = getWeatherDescription(description);
  
  const locale = language === 'fa' ? 'fa-IR' : 'en-US';
  
  const formatTime = (timestamp: number, timezone: number) => {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString(locale, { 
      hour: '2-digit', 
      minute: '2-digit',
      timeZone: 'UTC'
    });
  };

  const getWindDirection = (deg: number) => {
    const directions = [t.north, t.northEast, t.east, t.southEast, t.south, t.southWest, t.west, t.northWest];
    const index = Math.round(deg / 45) % 8;
    return directions[index];
  };

  return (
    <div className="current-weather">
      <div className="current-weather__header">
        <div className="location">
          <svg className="location-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2" />
            <circle cx="12" cy="10" r="3" strokeWidth="2" />
          </svg>
          <div className="location-info">
            <h2 className="city-name">{data.name}</h2>
            <span className="country">{data.sys.country}</span>
          </div>
        </div>
        <div className="current-time">
          {new Date().toLocaleDateString(locale, { 
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
      </div>

      <div className="current-weather__main">
        <div className="weather-visual">
          <WeatherIcon icon={data.weather[0]?.icon || '01d'} size="large" />
          <p className="weather-description">{translatedDescription}</p>
        </div>
        
        <div className="temperature-display">
          <div className="temp-main">
            <span className="temp-value">{Math.round(data.main.temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="temp-feels">
            {t.feelsLike}: {Math.round(data.main.feels_like)}°
          </div>
          <div className="temp-range">
            <span className="temp-high">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
              {Math.round(data.main.temp_max)}°
            </span>
            <span className="temp-low">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
              {Math.round(data.main.temp_min)}°
            </span>
          </div>
        </div>
      </div>

      <div className="current-weather__details">
        <div className="detail-card">
          <div className="detail-icon humidity-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.humidity}</span>
            <span className="detail-value">{data.main.humidity}%</span>
          </div>
          <div className="detail-bar">
            <div className="detail-bar-fill humidity" style={{ width: `${data.main.humidity}%` }}></div>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon wind-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.wind}</span>
            <span className="detail-value">{Math.round(data.wind.speed * 3.6)} {t.kmh}</span>
            <span className="detail-sub">{getWindDirection(data.wind.deg)}</span>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon visibility-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.visibility}</span>
            <span className="detail-value">{(data.visibility / 1000).toFixed(1)} {t.km}</span>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon pressure-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.pressure}</span>
            <span className="detail-value">{data.main.pressure} hPa</span>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon sunrise-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 18a5 5 0 0 0-10 0"/>
              <line x1="12" y1="2" x2="12" y2="9"/>
              <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/>
              <line x1="1" y1="18" x2="3" y2="18"/>
              <line x1="21" y1="18" x2="23" y2="18"/>
              <line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/>
              <line x1="23" y1="22" x2="1" y2="22"/>
              <polyline points="8 6 12 2 16 6"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.sunrise}</span>
            <span className="detail-value">{formatTime(data.sys.sunrise, data.timezone)}</span>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon sunset-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 18a5 5 0 0 0-10 0"/>
              <line x1="12" y1="9" x2="12" y2="2"/>
              <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/>
              <line x1="1" y1="18" x2="3" y2="18"/>
              <line x1="21" y1="18" x2="23" y2="18"/>
              <line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/>
              <line x1="23" y1="22" x2="1" y2="22"/>
              <polyline points="16 5 12 9 8 5"/>
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">{t.sunset}</span>
            <span className="detail-value">{formatTime(data.sys.sunset, data.timezone)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
