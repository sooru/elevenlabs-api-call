
import React from 'react';

interface TextAreaProps {
  text: string;
  setText: (text: string) => void;
  maxChars: number;
}

export const TextArea: React.FC<TextAreaProps> = ({ text, setText, maxChars }) => {
  const charsLeft = maxChars - text.length;

  return (
    <div>
      <label htmlFor="tts-text" className="block text-lg font-semibold text-slate-200 mb-2">
        Text
      </label>
      <div className="relative">
        <textarea
          id="tts-text"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, maxChars))}
          placeholder="Enter text to generate audio..."
          className="w-full h-48 bg-slate-900 text-slate-200 border border-slate-700 rounded-lg p-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition resize-none"
        />
        <div className="absolute bottom-3 right-3 text-sm text-slate-500">
          {charsLeft.toLocaleString()} characters remaining
        </div>
      </div>
    </div>
  );
};
