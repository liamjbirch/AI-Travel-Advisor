
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';
import { CATEGORY_IMAGES } from '../constants/categories';

const ExperienceModal: React.FC = () => {
  const { selectedExperience, setSelectedExperience } = useContext(AppContext);
  const t = useTranslations();

  if (!selectedExperience) return null;
  
  const imageUrl = CATEGORY_IMAGES[selectedExperience.category] || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop';

  const handleClose = () => {
    setSelectedExperience(null);
  }

  const bookingLinks = selectedExperience.bookingLinks.split(',').map(link => link.trim()).filter(link => link.startsWith('http'));

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col transform transition-transform duration-300 scale-95 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
            <img src={imageUrl} alt={selectedExperience.title} className="w-full h-48 sm:h-64 object-cover bg-gray-200" />
            <button 
                onClick={handleClose}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white/70 rounded-full p-2 text-gray-700 hover:bg-white hover:text-black transition"
                aria-label={t.close}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto">
            <span className="text-sm font-semibold uppercase text-white bg-[#B17E5B] px-3 py-1 rounded-full">
                {selectedExperience.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-4 mb-2">{selectedExperience.title}</h2>
            <p className="text-gray-600 leading-relaxed">{selectedExperience.description}</p>
            
            {bookingLinks.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3">{t.bookingInfo}</h3>
                <div className="flex flex-col space-y-2">
                  {bookingLinks.map((link, index) => (
                    <a 
                      key={index}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#2F4D40] text-white font-bold py-2 px-4 rounded-lg hover:bg-[#B17E5B] transition-all duration-300 text-center"
                    >
                      {t.bookNow} {bookingLinks.length > 1 ? index + 1 : ''}
                    </a>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceModal;
