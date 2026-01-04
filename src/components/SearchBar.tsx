import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const { t, language } = useLanguage();
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const popularCities = language === 'fa' 
    ? [
        { name: t.tehran, query: 'Tehran' },
        { name: t.mashhad, query: 'Mashhad' },
        { name: t.isfahan, query: 'Isfahan' },
        { name: t.shiraz, query: 'Shiraz' },
        { name: t.tabriz, query: 'Tabriz' },
        { name: t.kerman, query: 'Kerman' },
      ]
    : [
        { name: t.london, query: 'London' },
        { name: t.paris, query: 'Paris' },
        { name: t.tokyo, query: 'Tokyo' },
        { name: t.newYork, query: 'New York' },
        { name: t.tehran, query: 'Tehran' },
        { name: t.isfahan, query: 'Isfahan' },
      ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleCityClick = (cityQuery: string) => {
    onSearch(cityQuery);
    setQuery('');
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className={`search-form ${isFocused ? 'focused' : ''}`}>
        <div className="search-input-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8" strokeWidth="2" />
            <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={t.searchPlaceholder}
            className="search-input"
            disabled={isLoading}
          />
          {isLoading && (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          )}
        </div>
        <button type="submit" className="search-button" disabled={isLoading || !query.trim()}>
          {t.searchButton}
        </button>
      </form>
      
      <div className="popular-cities">
        <span className="popular-label">{t.popularCities}</span>
        <div className="city-tags">
          {popularCities.map((city) => (
            <button
              key={city.query}
              className="city-tag"
              onClick={() => handleCityClick(city.query)}
              disabled={isLoading}
            >
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
