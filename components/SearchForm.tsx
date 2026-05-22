import React, { useState, useContext, FormEvent, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';
import type { SearchFormData } from '../types';
import SliderInput from './SliderInput';
import { BUDGET_OPTIONS } from '../constants';
import { LanguageContext } from '../context/LanguageContext';
import { AIRPORT_SUGGESTIONS } from '../constants/airports';

const SearchForm: React.FC = () => {
  const { performSearch, loading } = useContext(AppContext);
  const t = useTranslations();
  const { language } = useContext(LanguageContext);

  const [formData, setFormData] = useState<SearchFormData>({
    cityOrAirport: '',
    budget: 'moderate',
    dateFrom: new Date().toISOString().split('T')[0],
    dateTo: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().split('T')[0],
    distance: 100,
    experienceLevel: 5,
    limitations: '',
  });

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const destinationInputRef = useRef<HTMLDivElement>(null);

  const [bgIndex, setBgIndex] = useState(0);

  const backgroundImages = [
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528543606781-2f6e6857f318?q=80&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1920&auto=format&fit=crop'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [backgroundImages.length]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSliderChange = (name: string, value: number) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    performSearch(formData);
  };

  useEffect(() => {
    if (formData.cityOrAirport.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const searchInput = formData.cityOrAirport.toLowerCase();
    const filtered = AIRPORT_SUGGESTIONS.filter(name =>
      name.toLowerCase().includes(searchInput)
    ).slice(0, 10);

    setSuggestions(filtered);
  }, [formData.cityOrAirport]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (destinationInputRef.current && !destinationInputRef.current.contains(event.target as Node)) {
        setSuggestions([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSuggestionClick = (suggestionText: string) => {
    setFormData(prev => ({ ...prev, cityOrAirport: suggestionText }));
    setSuggestions([]);
  };
  
  const budgetKeys = Object.keys(BUDGET_OPTIONS);

  return (
    <div className="relative -mt-8">
       <div className="absolute inset-0 bg-black overflow-hidden">
        {backgroundImages.map((url, index) => (
          <div
            key={index}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${url})`,
              opacity: index === bgIndex ? 1 : 0,
              transform: index === bgIndex ? 'scale(1.15)' : 'scale(1)',
              transition: 'opacity 2s ease-in-out, transform 8s ease-in-out',
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="relative container mx-auto flex flex-col items-center justify-center py-12 md:py-20 text-white text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">{t.tagline}</h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">{t.subTagline}</p>
      </div>
      
      <div className="relative container mx-auto pb-16">
        <form onSubmit={handleSubmit} className="bg-white/20 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-2xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 relative" ref={destinationInputRef}>
            <label htmlFor="cityOrAirport" className="block text-sm font-semibold text-lime-100 mb-1">{t.destination}</label>
            <input
              type="text"
              name="cityOrAirport"
              id="cityOrAirport"
              required
              autoComplete="off"
              className="w-full px-4 py-2 bg-transparent text-lime-100 border border-lime-200/50 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition placeholder:text-lime-200"
              placeholder={t.destinationPlaceholder}
              value={formData.cityOrAirport}
              onChange={handleChange}
            />
            {suggestions.length > 0 && (
              <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-lg mt-1 max-h-60 overflow-y-auto shadow-lg">
                {suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 text-gray-800 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <label htmlFor="budget" className="block text-sm font-semibold text-lime-100 mb-1">{t.budget}</label>
            <select
              name="budget"
              id="budget"
              className="w-full px-4 py-2 bg-transparent text-lime-100 border border-lime-200/50 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition"
              value={formData.budget}
              onChange={handleChange}
            >
              {budgetKeys.map(key => (
                <option key={key} value={key} className="text-black">{BUDGET_OPTIONS[key][language]}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-lime-100 mb-1">{t.dateRange}</label>
            <div className="flex space-x-2">
              <input
                type="date"
                name="dateFrom"
                aria-label={t.from}
                className="w-full px-4 py-2 bg-transparent text-lime-100 border border-lime-200/50 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition"
                value={formData.dateFrom}
                onChange={handleChange}
              />
              <input
                type="date"
                name="dateTo"
                aria-label={t.to}
                className="w-full px-4 py-2 bg-transparent text-lime-100 border border-lime-200/50 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition"
                value={formData.dateTo}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="md:col-span-2">
             <SliderInput
                label={t.willingToTravel}
                name="distance"
                min={10}
                max={500}
                step={10}
                value={formData.distance}
                unit="km"
                onChange={handleSliderChange}
            />
          </div>
          <div className="md:col-span-2">
            <SliderInput
                label={t.experienceLevel}
                name="experienceLevel"
                min={1}
                max={10}
                step={1}
                value={formData.experienceLevel}
                minLabel={t.newbie}
                maxLabel={t.pro}
                onChange={handleSliderChange}
            />
          </div>
           <div className="md:col-span-2">
            <label htmlFor="limitations" className="block text-sm font-semibold text-lime-100 mb-1">{t.limitations}</label>
            <textarea
              name="limitations"
              id="limitations"
              rows={3}
              className="w-full px-4 py-2 bg-transparent text-lime-100 border border-lime-200/50 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition placeholder:text-lime-200"
              placeholder={t.limitationsPlaceholder}
              value={formData.limitations}
              onChange={handleChange}
            ></textarea>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2F4D40] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#B17E5B] transition-all duration-300 transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                t.searchButton
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchForm;
