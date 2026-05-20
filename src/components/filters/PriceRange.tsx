'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface PriceRangeProps {
  min: number;
  max: number;
  currentMin?: number;
  currentMax?: number;
  onChange: (min: number, max: number) => void;
  step?: number;
  className?: string;
}

export function PriceRange({
  min,
  max,
  currentMin = min,
  currentMax = max,
  onChange,
  step = 10,
  className = '',
}: PriceRangeProps) {
  const [localMin, setLocalMin] = useState(currentMin);
  const [localMax, setLocalMax] = useState(currentMax);
  const [inputMin, setInputMin] = useState(String(currentMin));
  const [inputMax, setInputMax] = useState(String(currentMax));
  const minInputRef = useRef<HTMLInputElement>(null);
  const maxInputRef = useRef<HTMLInputElement>(null);

  // Validate and clamp values
  const clampValue = (value: number): number => {
    return Math.max(min, Math.min(max, Math.floor(value / step) * step));
  };

  // Update local state when props change
  useEffect(() => {
    const clampedMin = clampValue(currentMin);
    const clampedMax = clampValue(currentMax);
    setLocalMin(clampedMin);
    setLocalMax(clampedMax);
    setInputMin(String(clampedMin));
    setInputMax(String(clampedMax));
  }, [currentMin, currentMax, min, max, step]);

  // Handle slider min change
  const handleMinChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = clampValue(Number(e.target.value));
    if (newMin <= localMax) {
      setLocalMin(newMin);
      setInputMin(String(newMin));
      onChange(newMin, localMax);
    }
  }, [localMax, onChange, min, max, step]);

  // Handle slider max change
  const handleMaxChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = clampValue(Number(e.target.value));
    if (newMax >= localMin) {
      setLocalMax(newMax);
      setInputMax(String(newMax));
      onChange(localMin, newMax);
    }
  }, [localMin, onChange, min, max, step]);

  // Handle min input field change
  const handleMinInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputMin(value);

    if (value === '' || value === '-') return;

    const numValue = Number(value);
    if (isNaN(numValue)) return;

    const clampedValue = clampValue(numValue);
    if (clampedValue <= localMax) {
      setLocalMin(clampedValue);
      onChange(clampedValue, localMax);
    }
  }, [localMax, onChange, min, max, step]);

  // Handle max input field change
  const handleMaxInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputMax(value);

    if (value === '' || value === '-') return;

    const numValue = Number(value);
    if (isNaN(numValue)) return;

    const clampedValue = clampValue(numValue);
    if (clampedValue >= localMin) {
      setLocalMax(clampedValue);
      onChange(localMin, clampedValue);
    }
  }, [localMin, onChange, min, max, step]);

  // Handle input blur - ensure valid value
  const handleMinInputBlur = useCallback(() => {
    const value = inputMin === '' ? min : clampValue(Number(inputMin));
    setInputMin(String(value));
    if (value !== localMin) {
      setLocalMin(value);
      onChange(value, localMax);
    }
  }, [inputMin, localMin, localMax, min, onChange, step, max]);

  const handleMaxInputBlur = useCallback(() => {
    const value = inputMax === '' ? max : clampValue(Number(inputMax));
    setInputMax(String(value));
    if (value !== localMax) {
      setLocalMax(value);
      onChange(localMin, value);
    }
  }, [inputMax, localMax, localMin, max, onChange, step, min]);

  const minPercent = ((localMin - min) / (max - min)) * 100;
  const maxPercent = ((localMax - min) / (max - min)) * 100;
  const range = max - min;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Range Slider */}
      <div className="relative pt-8 pb-2">
        {/* Background track */}
        <div className="absolute top-8 left-0 right-0 h-2 bg-gray-700 rounded-full pointer-events-none" />

        {/* Active track */}
        <div
          className="absolute top-8 h-2 bg-[#FF8533] rounded-full pointer-events-none transition-all"
          style={{
            left: `${minPercent}%`,
            right: `${100 - maxPercent}%`,
          }}
        />

        {/* Min slider */}
        <input
          ref={minInputRef}
          type="range"
          min={min}
          max={max}
          step={step}
          value={localMin}
          onChange={handleMinChange}
          className="absolute top-8 w-full h-2 bg-transparent rounded-full pointer-events-auto appearance-none cursor-pointer z-3
            [&::-webkit-slider-thumb]:appearance-none 
            [&::-webkit-slider-thumb]:w-5 
            [&::-webkit-slider-thumb]:h-5 
            [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:bg-[#FF8533]
            [&::-webkit-slider-thumb]:cursor-grab
            [&::-webkit-slider-thumb]:active:cursor-grabbing
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:transition-all
            [&::-webkit-slider-thumb]:hover:shadow-[0_0_0_8px_rgba(255,133,51,0.15)]
            [&::-moz-range-thumb]:w-5 
            [&::-moz-range-thumb]:h-5 
            [&::-moz-range-thumb]:rounded-full 
            [&::-moz-range-thumb]:bg-[#FF8533]
            [&::-moz-range-thumb]:cursor-grab
            [&::-moz-range-thumb]:active:cursor-grabbing
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-white
            [&::-moz-range-thumb]:transition-all
            [&::-moz-range-thumb]:box-shadow-lg
            [&::-moz-range-thumb]:hover:shadow-[0_0_0_8px_rgba(255,133,51,0.15)]"
          style={{ zIndex: localMin > min + range / 2 ? 5 : 3 }}
        />

        {/* Max slider */}
        <input
          ref={maxInputRef}
          type="range"
          min={min}
          max={max}
          step={step}
          value={localMax}
          onChange={handleMaxChange}
          className="absolute top-8 w-full h-2 bg-transparent rounded-full pointer-events-auto appearance-none cursor-pointer z-4
            [&::-webkit-slider-thumb]:appearance-none 
            [&::-webkit-slider-thumb]:w-5 
            [&::-webkit-slider-thumb]:h-5 
            [&::-webkit-slider-thumb]:rounded-full 
            [&::-webkit-slider-thumb]:bg-[#FF8533]
            [&::-webkit-slider-thumb]:cursor-grab
            [&::-webkit-slider-thumb]:active:cursor-grabbing
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:transition-all
            [&::-webkit-slider-thumb]:hover:shadow-[0_0_0_8px_rgba(255,133,51,0.15)]
            [&::-moz-range-thumb]:w-5 
            [&::-moz-range-thumb]:h-5 
            [&::-moz-range-thumb]:rounded-full 
            [&::-moz-range-thumb]:bg-[#FF8533]
            [&::-moz-range-thumb]:cursor-grab
            [&::-moz-range-thumb]:active:cursor-grabbing
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-white
            [&::-moz-range-thumb]:transition-all
            [&::-moz-range-thumb]:box-shadow-lg
            [&::-moz-range-thumb]:hover:shadow-[0_0_0_8px_rgba(255,133,51,0.15)]"
          style={{ zIndex: localMax < min + range / 2 ? 5 : 4 }}
        />
      </div>

      {/* Display values */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label htmlFor="min-price" className="text-gray-400 shrink-0">
            Від:
          </label>
          <input
            id="min-price"
            ref={minInputRef}
            type="number"
            min={min}
            max={max}
            step={step}
            value={inputMin}
            onChange={handleMinInputChange}
            onBlur={handleMinInputBlur}
            className="flex-1 sm:flex-none w-full sm:w-20 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-500 hover:border-[#FF8533] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8533] focus:border-transparent"
            placeholder={String(min)}
          />
          <span className="text-gray-400 shrink-0">₴</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label htmlFor="max-price" className="text-gray-400 shrink-0">
            До:
          </label>
          <input
            id="max-price"
            ref={maxInputRef}
            type="number"
            min={min}
            max={max}
            step={step}
            value={inputMax}
            onChange={handleMaxInputChange}
            onBlur={handleMaxInputBlur}
            className="flex-1 sm:flex-none w-full sm:w-20 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-500 hover:border-[#FF8533] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF8533] focus:border-transparent"
            placeholder={String(max)}
          />
          <span className="text-gray-400 shrink-0">₴</span>
        </div>
      </div>
    </div>
  );
}
