import type { HourlyForecast as HourlyForecastType } from '../types/weather';
import { useLanguage } from '../i18n/LanguageContext';
import WeatherIcon from './WeatherIcon';
import './HourlyForecast.css';

interface HourlyForecastProps {
  data: HourlyForecastType[];
  getWeatherDescription: (description: string) => string;
}

const HourlyForecast = ({ data }: HourlyForecastProps) => {
  const { t } = useLanguage();
  
  return (
    <div className="hourly-forecast">
      <h3 className="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        {t.hourlyForecast}
      </h3>
      
      <div className="hourly-scroll">
        <div className="hourly-items">
          {data.map((hour, index) => (
            <div 
              key={index} 
              className="hourly-item"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="hourly-time">{hour.time}</span>
              <WeatherIcon icon={hour.icon} size="small" />
              <span className="hourly-temp">{Math.round(hour.temp)}°</span>
              {hour.pop > 0 && (
                <div className="hourly-rain">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </svg>
                  <span>{Math.round(hour.pop * 100)}%</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;
