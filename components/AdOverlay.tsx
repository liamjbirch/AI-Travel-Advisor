import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';

const AdOverlay: React.FC = () => {
  const { isAdVisible, hideAdAndReset } = useContext(AppContext);
  const t = useTranslations();

  if (!isAdVisible) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center p-4 text-center text-white animate-fade-in">
        <div className="max-w-md">
            <img src={`https://picsum.photos/400/300?random=ad`} alt="Advertisement" className="rounded-lg shadow-2xl mb-8" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.adText}</h2>
            <button
                onClick={hideAdAndReset}
                className="bg-[#B17E5B] text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-[#B17E5B] transition-all duration-300 transform hover:scale-105 text-lg"
            >
                {t.adButton}
            </button>
        </div>
    </div>
  );
};

export default AdOverlay;
