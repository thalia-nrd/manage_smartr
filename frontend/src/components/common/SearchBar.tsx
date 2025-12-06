'use client';

import { Input } from '@/components/ui/input';

interface SearchBarProps {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, placeholder, onChange }: SearchBarProps) => {
  return (
    <Input
      placeholder={placeholder}
      className="mb-4 w-full max-w-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
