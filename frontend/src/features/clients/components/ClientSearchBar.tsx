'use client';

import { Input } from '@/components/ui/input';

interface ClientSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const ClientSearchBar = ({ value, onChange }: ClientSearchBarProps) => {
  return (
    <Input
      placeholder="Search client name, company, or projects..."
      className="mb-4 w-full max-w-sm"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
