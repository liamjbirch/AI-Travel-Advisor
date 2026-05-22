
import React, { useState, useEffect } from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Spinner: React.FC = () => {
  const t = useTranslations();
  const [messageIndex, setMessageIndex] = useState(0);
  
  const loadingMessages = t.loadingMessages || ["Our AI is planning your perfect trip..."];

  useEffect(() => {
    if (loadingMessages.length > 1) {
      const interval = setInterval(() => {
        setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [loadingMessages.length]);

  return (
    <div className="flex flex-col items-center justify-center my-16 text-center">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-[#2F4D40]"></div>
        <p className="text-gray-600 mt-4 font-semibold w-full max-w-md h-12 flex items-center justify-center animate-fade-in" key={messageIndex}>
            {loadingMessages[messageIndex]}
        </p>
    </div>
  );
};

export default Spinner;