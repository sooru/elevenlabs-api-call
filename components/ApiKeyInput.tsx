import React, { useState } from 'react';

interface ApiKeyInputProps {
  onSave: (apiKey: string) => void;
  initialError?: string | null;
}

export const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onSave, initialError }) => {
  const [key, setKey] = useState('');

  const handleSave = () => {
    if (key.trim()) {
      onSave(key.trim());
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-900">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg space-y-6">
        <h1 className="text-2xl font-bold text-white text-center">Enter API Key</h1>
        <p className="text-slate-400 text-center">
          Please provide your ElevenLabs API key to use the application.
        </p>
        
        {initialError && <p className="text-red-400 text-sm text-center bg-red-900/50 p-3 rounded-lg">{initialError}</p>}
        
        <div>
          <label htmlFor="api-key" className="sr-only">
            ElevenLabs API Key
          </label>
          <input
            id="api-key"
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Enter your API key"
            className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>
        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Save and Continue
        </button>
         <p className="text-xs text-slate-500 text-center">
            Your API key is stored securely in your browser's local storage.
        </p>
      </div>
    </div>
  );
};