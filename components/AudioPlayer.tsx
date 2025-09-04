
import React from 'react';

interface AudioPlayerProps {
  src: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src }) => {
  return (
    <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white mb-4">Output</h2>
        <div className="flex items-center space-x-4">
            <audio controls src={src} className="w-full">
                Your browser does not support the audio element.
            </audio>
            <a
                href={src}
                download="elevenlabs_audio.mp3"
                className="flex-shrink-0 bg-slate-700 hover:bg-slate-600 text-white font-bold p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
                title="Download Audio"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </a>
        </div>
    </div>
  );
};
