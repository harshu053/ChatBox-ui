import React from 'react';

interface TextAreaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  onKeyDown?: (e: React.KeyboardEvent) => void;
  rows?: number;
  autoFocus?: boolean;
}

export const TextArea: React.FC<TextAreaProps> = ({
  value,
  onChange,
  placeholder,
  disabled = false,
  className = '',
  onKeyDown,
  rows = 1,
  autoFocus = false,
}) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      onKeyDown={onKeyDown}
      autoFocus={autoFocus}
      rows={rows}
      className={`w-full px-4 py-3 bg-transparent border-0 text-text-primary placeholder-text-secondary focus:outline-none resize-none ${className}`}
    />
  );
};