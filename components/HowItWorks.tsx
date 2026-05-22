
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Step: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="text-center p-6 bg-white rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-center h-20 w-20 rounded-full bg-[#2F4D40] text-white mx-auto mb-4 text-4xl">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const HowItWorks: React.FC = () => {
    const t = useTranslations();
    
    return (
        <div className="py-12 bg-gray-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">{t.hiwTitle}</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">{t.hiwSubTitle}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Step icon="📝" title={t.step1Title} description={t.step1Desc} />
                    <Step icon="🤖" title={t.step2Title} description={t.step2Desc} />
                    <Step icon="✈️" title={t.step3Title} description={t.step3Desc} />
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
