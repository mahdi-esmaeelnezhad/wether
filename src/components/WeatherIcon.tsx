import React from 'react';
import './WeatherIcon.css';

interface WeatherIconProps {
  icon: string;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ icon, size = 'medium', animated = true }) => {
  const getIconClass = () => {
    const baseClass = `weather-icon weather-icon--${size}`;
    if (!animated) return baseClass;
    return `${baseClass} weather-icon--animated`;
  };

  const renderIcon = () => {
    switch (icon) {
      case '01d': // clear sky day
        return (
          <div className={`${getIconClass()} sun`}>
            <div className="sun-body"></div>
            <div className="sun-rays">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="ray" style={{ '--i': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>
        );
      case '01n': // clear sky night
        return (
          <div className={`${getIconClass()} moon`}>
            <div className="moon-body">
              <div className="moon-crater moon-crater--1"></div>
              <div className="moon-crater moon-crater--2"></div>
              <div className="moon-crater moon-crater--3"></div>
            </div>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="star" style={{ '--i': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>
        );
      case '02d': // few clouds day
      case '03d': // scattered clouds
        return (
          <div className={`${getIconClass()} partly-cloudy-day`}>
            <div className="sun-small">
              <div className="sun-body"></div>
            </div>
            <div className="cloud cloud--front">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
          </div>
        );
      case '02n': // few clouds night
      case '03n':
        return (
          <div className={`${getIconClass()} partly-cloudy-night`}>
            <div className="moon-small">
              <div className="moon-body"></div>
            </div>
            <div className="cloud cloud--front">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
          </div>
        );
      case '04d': // broken clouds
      case '04n':
        return (
          <div className={`${getIconClass()} cloudy`}>
            <div className="cloud cloud--back">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
            <div className="cloud cloud--front">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
          </div>
        );
      case '09d': // shower rain
      case '09n':
      case '10d': // rain
      case '10n':
        return (
          <div className={`${getIconClass()} rainy`}>
            <div className="cloud cloud--rain">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
            <div className="rain-drops">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="drop" style={{ '--i': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>
        );
      case '11d': // thunderstorm
      case '11n':
        return (
          <div className={`${getIconClass()} thunderstorm`}>
            <div className="cloud cloud--storm">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
            <div className="lightning">
              <svg viewBox="0 0 24 40" className="bolt">
                <path d="M13 0L4 20h6l-3 20 12-24h-7z" />
              </svg>
            </div>
            <div className="rain-drops rain-drops--storm">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="drop" style={{ '--i': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>
        );
      case '13d': // snow
      case '13n':
        return (
          <div className={`${getIconClass()} snowy`}>
            <div className="cloud cloud--snow">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
            <div className="snowflakes">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="snowflake" style={{ '--i': i } as React.CSSProperties}>❄</div>
              ))}
            </div>
          </div>
        );
      case '50d': // mist/fog
      case '50n':
        return (
          <div className={`${getIconClass()} foggy`}>
            <div className="fog-lines">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="fog-line" style={{ '--i': i } as React.CSSProperties}></div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className={`${getIconClass()} cloudy`}>
            <div className="cloud cloud--default">
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
              <div className="cloud-part"></div>
            </div>
          </div>
        );
    }
  };

  return renderIcon();
};

export default WeatherIcon;


