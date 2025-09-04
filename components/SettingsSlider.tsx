import React from 'react';

interface SettingsSliderProps {
  label: string;
  value: number;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  min?: number;
  max?: number;
  step?: number;
  description?: string;
  disabled?: boolean;
}

export const SettingsSlider: React.FC<SettingsSliderProps> = ({
  label, value, onChange, min = 0, max = 1, step = 0.01, description, disabled = false
}) => {
  return (
    <div className={disabled ? 'opacity-50' : ''}>
      <div className="flex justify-between items-center mb-1">
        <label className="text-sm font-medium text-slate-300">{label}</label>
        <span className="text-sm font-mono bg-slate-700 text-indigo-300 px-2 py-0.5 rounded-md">
          {value.toFixed(2)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full h-2 bg-slate-700 rounded-lg appearance-none ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} 
                   [&::-webkit-slider-thumb]:appearance-none 
                   [&::-webkit-slider-thumb]:h-4 
                   [&::-webkit-slider-thumb]:w-4 
                   [&::-webkit-slider-thumb]:rounded-full 
                   [&::-webkit-slider-thumb]:transition-colors
                   ${disabled ? '[&::-webkit-slider-thumb]:bg-slate-500' : '[&::-webkit-slider-thumb]:bg-indigo-500'}`}
      />
      {description && <p className="text-xs text-slate-500 mt-2">{description}</p>}
    </div>
  );
};