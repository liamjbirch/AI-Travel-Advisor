
import React, { createContext, useState, ReactNode, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SearchFormData, Experience } from '../types';
import { generateExperiences } from '../services/geminiService';
import { LanguageContext } from './LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

interface AppContextType {
  loading: boolean;
  error: string | null;
  results: Experience[];
  selectedExperience: Experience | null;
  isAdVisible: boolean;
  performSearch: (data: SearchFormData) => Promise<void>;
  setSelectedExperience: (experience: Experience | null) => void;
  showAd: () => void;
  hideAdAndReset: () => void;
  clearError: () => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<Experience[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [isAdVisible, setIsAdVisible] = useState(false);
  
  const { language } = useContext(LanguageContext);
  const t = useTranslations();
  const navigate = useNavigate();

  const parseGeminiResponse = (text: string): Experience[] => {
    return text
      .split('\n')
      .map(line => line.trim())
      .filter(line => line)
      .map(line => {
        const parts = line.split('|').map(part => part.trim());
        if (parts.length >= 4) {
          return {
            category: parts[0],
            title: parts[1],
            description: parts[2],
            bookingLinks: parts[3],
          };
        }
        return null;
      })
      .filter((item): item is Experience => item !== null);
  };

  const performSearch = async (data: SearchFormData) => {
    setLoading(true);
    setError(null);
    setResults([]);
    navigate('/results');

    try {
      const responseText = await generateExperiences(data, language);
      if (!responseText) {
          throw new Error("Received empty response from AI service.");
      }
      const parsedResults = parseGeminiResponse(responseText);
      setResults(parsedResults);
    } catch (err) {
      console.error(err);
      setError(t.geminiError);
    } finally {
      setLoading(false);
    }
  };
  
  const showAd = () => {
    setIsAdVisible(true);
  };
  
  const hideAdAndReset = () => {
    setIsAdVisible(false);
    setResults([]);
    setError(null);
    navigate('/search');
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AppContext.Provider value={{ loading, error, results, performSearch, selectedExperience, setSelectedExperience, isAdVisible, showAd, hideAdAndReset, clearError }}>
      {children}
    </AppContext.Provider>
  );
};
