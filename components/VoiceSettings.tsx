import React, { useMemo } from 'react';
import type { Voice, Model } from '../types';
import { SettingsSlider } from './SettingsSlider';
import { Toggle } from './Toggle';

interface VoiceSettingsProps {
  voices: Voice[];
  models: Model[];
  selectedVoice: Voice | null;
  setSelectedVoice: (voice: Voice) => void;
  selectedModelId: string;
  setSelectedModelId: (id: string) => void;
  stability: number;
  setStability: (value: number) => void;
  similarityBoost: number;
  setSimilarityBoost: (value: number) => void;
  styleExaggeration: number;
  setStyleExaggeration: (value: number) => void;
  speed: number;
  setSpeed: (value: number) => void;
  useSpeakerBoost: boolean;
  setUseSpeakerBoost: (value: boolean) => void;
}

const Selector: React.FC<{
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
}> = ({ id, label, value, onChange, options }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-2">
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={onChange}
      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </div>
);

const PreviewButton: React.FC<{ previewUrl: string | undefined }> = ({ previewUrl }) => {
    if (!previewUrl) return null;

    const handlePlay = (e: React.MouseEvent) => {
        e.stopPropagation();
        const audio = new Audio(previewUrl);
        audio.play();
    };

    return (
        <button
            onClick={handlePlay}
            className="flex-shrink-0 bg-slate-700 hover:bg-slate-600 text-white font-bold p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
            title="Preview Voice"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
        </button>
    );
};


export const VoiceSettings: React.FC<VoiceSettingsProps> = (props) => {
  const {
    voices, models, selectedVoice, setSelectedVoice, selectedModelId, setSelectedModelId,
    stability, setStability, similarityBoost, setSimilarityBoost, styleExaggeration, setStyleExaggeration,
    speed, setSpeed, useSpeakerBoost, setUseSpeakerBoost
  } = props;

  const modelOptions = models.map(m => ({ value: m.model_id, label: m.name }));
  const selectedModel = models.find(m => m.model_id === selectedModelId);

  const groupedVoices = useMemo(() => {
    return voices.reduce<Record<string, Voice[]>>((acc, voice) => {
      const category = voice.category || 'uncategorized';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(voice);
      return acc;
    }, {});
  }, [voices]);
  
  const formatCategoryName = (name: string) => {
    return name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getVoiceLabel = (voice: Voice) => {
    const labels = Object.values(voice.labels);
    if (labels.length === 0) {
        return voice.name;
    }
    const formattedLabels = labels.map(l => l.charAt(0).toUpperCase() + l.slice(1)).join(' · ');
    return `${voice.name} (${formattedLabels})`;
  };

  const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const voice = voices.find(v => v.voice_id === e.target.value);
    if (voice) {
      setSelectedVoice(voice);
    }
  };
  
  const isStyleSliderEnabled = selectedModelId === 'eleven_multilingual_v2';

  return (
    <div className="bg-slate-800/50 rounded-xl shadow-lg p-6 space-y-6 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-white">Settings</h2>
      
      <div>
        <label htmlFor="voice" className="block text-sm font-medium text-slate-300 mb-2">
            Voice
        </label>
        <div className="flex items-center gap-2">
            <select
                id="voice"
                value={selectedVoice?.voice_id || ''}
                onChange={handleVoiceChange}
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            >
                {Object.entries(groupedVoices).map(([category, voiceList]) => (
                    <optgroup label={formatCategoryName(category)} key={category}>
                        {voiceList.map(voice => (
                            <option key={voice.voice_id} value={voice.voice_id}>
                                {getVoiceLabel(voice)}
                            </option>
                        ))}
                    </optgroup>
                ))}
            </select>
            <PreviewButton previewUrl={selectedVoice?.preview_url} />
        </div>
      </div>
      
      <div>
        <Selector
            id="model"
            label="Model"
            value={selectedModelId}
            onChange={(e) => setSelectedModelId(e.target.value)}
            options={modelOptions}
        />
        {selectedModel?.description && (
            <p className="text-xs text-slate-400 mt-2">{selectedModel.description}</p>
        )}
      </div>

      <div className="border-t border-slate-700 pt-6 space-y-6">
        <h3 className="text-lg font-semibold text-slate-200">Voice Settings</h3>
        <SettingsSlider
            label="Stability"
            value={stability}
            onChange={(e) => setStability(parseFloat(e.target.value))}
            min={0} max={1} step={0.01}
            description="Higher values are more stable but may sound monotonous."
        />
        <SettingsSlider
            label="Clarity + Similarity"
            value={similarityBoost}
            onChange={(e) => setSimilarityBoost(parseFloat(e.target.value))}
            min={0} max={1} step={0.01}
            description="Higher values improve clarity but can introduce artifacts."
        />
        <SettingsSlider
            label="Style Exaggeration"
            value={styleExaggeration}
            onChange={(e) => setStyleExaggeration(parseFloat(e.target.value))}
            min={0} max={1} step={0.01}
            description={isStyleSliderEnabled ? "Higher values exaggerate the voice's style." : "Only supported by 'Eleven Multilingual v2' model."}
            disabled={!isStyleSliderEnabled}
        />
        <SettingsSlider
            label="Speed"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            min={0.7} max={1.2} step={0.01}
            description="Adjusts the speaking rate. Must be between 0.7 and 1.2."
        />
        <Toggle
            label="Speaker Boost"
            enabled={useSpeakerBoost}
            setEnabled={setUseSpeakerBoost}
            description="Boosts audio clarity. Recommended for all voices."
        />
      </div>
    </div>
  );
};