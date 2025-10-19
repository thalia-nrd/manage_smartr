'use client';

import { ColorType } from "@/types/color";
import { Chip } from "../ui/chip";
//import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

export interface StatusProps {
  status: string;
  color?: ColorType;
  size?: 'md' | 'xs';
  outline?: boolean;
  options?: { label: string; value: string; color?: ColorType }[];
  onSelect?: (value: string) => void;
  disabled?: boolean;
}

export function Status({
  status,
  color,
  size = 'md',
  outline = false,
  options,
  onSelect,
  disabled = false,
}: StatusProps) {
  const selected = options?.find((option) => option.value === status);
  const chipColor = selected?.color || color || 'gray';

  // interactive mode for admins
    

  // view-only mode for clients
  return (
    <Chip
      color={chipColor}
      variant={outline ? 'outline' : 'default'}
      size={size === 'xs' ? 'sm' : 'md'}
    >
      {selected?.label ?? status}
    </Chip>
  );
}