
import React, { useState } from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ContactUs: React.FC = () => {
    const t = useTranslations();
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="text-center py-20">
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-6 rounded-lg max-w-md mx-auto shadow-md">
                    <p className="font-bold text-xl">{t.messageSuccess}</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">{t.contactTitle}</h2>
                    <p className="text-lg text-gray-600 mb-12">{t.contactSubTitle}</p>
                </div>
                <div className="max-w-xl mx-auto">
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">{t.name}</label>
                            <input type="text" id="name" name="name" required className="w-full px-4 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition" placeholder={t.namePlaceholder} />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">{t.email}</label>
                            <input type="email" id="email" name="email" required className="w-full px-4 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition" placeholder={t.emailPlaceholder} />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">{t.message}</label>
                            <textarea id="message" name="message" rows={5} required className="w-full px-4 py-2 bg-white text-gray-800 border border-gray-300 rounded-lg focus:ring-[#B17E5B] focus:border-[#B17E5B] transition" placeholder={t.messagePlaceholder}></textarea>
                        </div>
                        <div>
                             <button type="submit" className="w-full bg-[#2F4D40] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#B17E5B] transition-all duration-300 transform hover:scale-105">
                                {t.sendMessage}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
