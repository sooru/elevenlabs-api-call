
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="flex justify-between items-center pb-4 border-b border-slate-700">
            <div>
                <h1 className="text-3xl font-bold text-white">AI Voice Generator</h1>
                <p className="text-slate-400">Powered by ElevenLabs</p>
            </div>
        </header>
    );
};
