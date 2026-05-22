
import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ResultsList from './components/ResultsList';
import HowItWorks from './components/HowItWorks';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import ExperienceModal from './components/ExperienceModal';
import AdOverlay from './components/AdOverlay';
import Spinner from './components/Spinner';
import { AppContext } from './context/AppContext';

const App: React.FC = () => {
  const { loading, error } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/search" element={<SearchForm />} />
          <Route path="/results" element={<ResultsList />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<Navigate to="/search" />} />
        </Routes>

        {loading && <Spinner />}
        {error && <div className="text-center text-red-500 font-semibold my-8">{error}</div>}

      </main>
      <Footer />
      <ExperienceModal />
      <AdOverlay />
    </div>
  );
};

export default App;