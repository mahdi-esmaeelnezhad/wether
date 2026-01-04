import type { DailyForecast as DailyForecastType } from '../types/weather';
import { useLanguage } from '../i18n/LanguageContext';
import WeatherIcon from './WeatherIcon';
import './DailyForecast.css';

interface DailyForecastProps {
  data: DailyForecastType[];
  getWeatherDescription: (description: string) => string;
}

const DailyForecast = ({ data, getWeatherDescription }: DailyForecastProps) => {
  const { t, isRTL } = useLanguage();
  
  const getTemperatureBarStyle = (min: number, max: number, dayMin: number, dayMax: number) => {
    const minPercent = ((dayMin - min) / (max - min)) * 100;
    const maxPercent = ((dayMax - min) / (max - min)) * 100;
    return isRTL ? {
      right: `${minPercent}%`,
      width: `${maxPercent - minPercent}%`,
    } : {
      left: `${minPercent}%`,
      width: `${maxPercent - minPercent}%`,
    };
  };

  const allTemps = data.flatMap(d => [d.tempMin, d.tempMax]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);

  return (
    <div className="daily-forecast">
      <h3 className="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        {t.dailyForecast}
      </h3>

      <div className="daily-items">
        {data.map((day, index) => (
          <div 
            key={index} 
            className={`daily-item ${index === 0 ? 'daily-item--today' : ''}`}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <div className="daily-day">
              <span className="day-name">{index === 0 ? t.today : day.dayName}</span>
              <span className="day-date">{day.date}</span>
            </div>
            
            <div className="daily-weather">
              <WeatherIcon icon={day.icon} size="small" animated={false} />
              <span className="daily-description">
                {getWeatherDescription(day.description)}
              </span>
            </div>

            {day.pop > 0 && (
              <div className="daily-rain">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                </svg>
                <span>{Math.round(day.pop * 100)}%</span>
              </div>
            )}

            <div className="daily-temps">
              <span className="temp-min">{Math.round(day.tempMin)}°</span>
              <div className="temp-bar">
                <div 
                  className="temp-bar-fill"
                  style={getTemperatureBarStyle(globalMin, globalMax, day.tempMin, day.tempMax)}
                ></div>
              </div>
              <span className="temp-max">{Math.round(day.tempMax)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
