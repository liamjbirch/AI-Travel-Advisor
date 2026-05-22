import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { AppContext } from '../context/AppContext';
import { useTranslations } from '../hooks/useTranslations';

const Header: React.FC = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  const { showAd } = useContext(AppContext);
  const t = useTranslations();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLanguageChange = (lang: 'en' | 'es') => {
    setLanguage(lang);
  };
  
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-[#B17E5B]'
        : 'text-gray-600 hover:text-[#B17E5B]'
    }`;
    
  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-4 py-2 text-base font-medium transition-colors ${
      isActive
        ? 'text-[#B17E5B] bg-gray-100'
        : 'text-gray-700 hover:bg-gray-100'
    }`;


  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 md:h-32">
          <NavLink to="/search" className="text-3xl md:text-4xl font-bold text-[#2F4D40] tracking-widest uppercase">
            Wander
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink to="/how-it-works" className={navLinkClass}>
              {t.howItWorks}
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              {t.contactUs}
            </NavLink>
            <button
              onClick={showAd}
              className="text-sm font-medium bg-[#2F4D40] text-white px-4 py-2 rounded-full hover:bg-[#B17E5B] transition-all duration-300 transform hover:scale-105"
            >
              {t.newSearch}
            </button>
          </nav>
          
          <div className="flex items-center">
             <div className="flex items-center space-x-2 mr-4">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`px-2 py-1 text-sm rounded-md ${
                    language === 'en' ? 'bg-[#2F4D40] text-white' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => handleLanguageChange('es')}
                  className={`px-2 py-1 text-sm rounded-md ${
                    language === 'es' ? 'bg-[#2F4D40] text-white' : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  ES
                </button>
              </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2F4D40]"
                aria-expanded={isMenuOpen}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                   <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg animate-fade-in" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/how-it-works" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>
              {t.howItWorks}
            </NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>
              {t.contactUs}
            </NavLink>
            <button
              onClick={() => {
                showAd();
                setIsMenuOpen(false);
              }}
              className="w-full text-left block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              {t.newSearch}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
