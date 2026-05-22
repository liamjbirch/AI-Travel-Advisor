import React from 'react';

interface SliderInputProps {
  label: string;
  name: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  minLabel?: string;
  maxLabel?: string;
  onChange: (name: string, value: number) => void;
}

const SliderInput: React.FC<SliderInputProps> = ({ label, name, min, max, step, value, unit, minLabel, maxLabel, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(name, parseInt(e.target.value, 10));
  };
  
  return (
    <div>
      <label className="block text-sm font-semibold text-lime-100 mb-1">
        {label}: <span className="font-bold text-white">{value}{unit}</span>
      </label>
      <input
        type="range"
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#2F4D40]"
      />
      {(minLabel || maxLabel) && (
        <div className="flex justify-between text-xs text-lime-200 mt-1">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  );
};

export default SliderInput;