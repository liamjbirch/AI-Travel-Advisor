
import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../lib/translations';

export const useTranslations = () => {
  const { language } = useContext(LanguageContext);
  return translations[language];
};
