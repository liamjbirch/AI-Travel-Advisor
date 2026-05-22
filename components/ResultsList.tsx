
import React, { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import ExperienceCard from './ExperienceCard';
import { useTranslations } from '../hooks/useTranslations';

const ResultsList: React.FC = () => {
  const { results, loading } = useContext(AppContext);
  const t = useTranslations();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!loading && results.length === 0) {
    return <Navigate to="/search" />;
  }
  
  return (
    <div className="animate-fade-in">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">{t.resultsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((exp, index) => (
                <ExperienceCard key={index} experience={exp} index={index} />
            ))}
        </div>
    </div>
  );
};

export default ResultsList;
