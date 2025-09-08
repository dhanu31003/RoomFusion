import React from 'react';

export const Header: React.FC = () => (
    <header className="text-center">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 tracking-tight">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Room</span>Fusion ✨
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Reimagine your space. Upload a photo and tell me how to change it.
        </p>
    </header>
);