
import React, { useContext } from 'react';
import type { Experience } from '../types';
import { AppContext } from '../context/AppContext';
import { CATEGORY_IMAGES } from '../constants/categories';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, index }) => {
  const { setSelectedExperience } = useContext(AppContext);
  const imageUrl = CATEGORY_IMAGES[experience.category] || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop';

  return (
    <div 
        onClick={() => setSelectedExperience(experience)}
        className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform hover:-translate-y-2 transition-transform duration-300 group animate-slide-up"
        style={{ animationDelay: `${index * 100}ms`}}
    >
      <div className="relative">
        <img src={imageUrl} alt={experience.title} className="w-full h-48 object-cover bg-gray-200" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <span className="text-xs font-semibold uppercase text-white bg-[#B17E5B]/80 px-2 py-1 rounded">
            {experience.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#2F4D40] transition-colors">{experience.title}</h3>
      </div>
    </div>
  );
};

export default ExperienceCard;
