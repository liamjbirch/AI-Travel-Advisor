import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center text-gray-500">
                <div className="text-3xl font-bold text-[#2F4D40] tracking-widest uppercase mx-auto mb-4">
                    Wander
                </div>
                <p>&copy; {currentYear} Wander. All rights reserved.</p>
                <p className="text-xs mt-2">Your AI-powered travel companion.</p>
            </div>
        </footer>
    );
};

export default Footer;