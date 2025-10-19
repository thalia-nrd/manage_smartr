'use client';

import { ColorType } from "@/types/color";
import { Chip } from "../ui/chip";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';

export interface StatusProps {
  status: string;
  color?: ColorType;
  size?: 'md' | 'xs';
  outline?: boolean; // bordered version
  flat?: boolean;
  options?: { label: string; value: string; color?: ColorType }[];
  onSelect?: (value: string) => void;
  disabled?: boolean;
}

export function Status({
  status,
  color,
  size = 'md',
  outline = false,
  flat = false,
  options,
  onSelect,
  disabled = false,
}: StatusProps) {
  const selected = options?.find((option) => option.value === status);
  const chipColor = selected?.color || color || 'gray';

  // interactive mode for admins
  if (options && onSelect && !disabled) {
    return (
      <Select value={status} onValueChange={onSelect} disabled={disabled}>
        <SelectTrigger
          className={
            'inline-flex items-center justify-center px-4 py-2 rounded-md font-bold cursor-pointer' +
            ` bg-${chipColor}-50 text-${chipColor}-500` +
            (outline ? ' border-1 border-white' : '')
          }
        >
          <SelectValue>{selected?.label ?? status}</SelectValue>
        </SelectTrigger>

        <SelectContent>
          <div className="flex flex-col gap-1 p-2">
            {options.map(({ value, label, color }) => (
              <SelectItem
                key={value}
                value={value}
                className={
                  'px-4 py-2 rounded-md font-bold cursor-pointer' +
                  ` bg-${color}-50 text-${color}-500`
                }
              >
                {label}
              </SelectItem>
            ))}
          </div>
        </SelectContent>
      </Select>
    );
  }

  // view-only mode for clients
  return (
    <Chip
      color={chipColor}
      variant={outline ? 'outline' : 'default'}
      size={size === 'xs' ? 'sm' : 'md'}
      className={
        (flat
          ? 'rounded-md shadow-none border-none'
          : 'border-2 border-white shadow-sm rounded-full'
        ) +
        ' max-w-full flex-shrink overflow-hidden text-ellipsis whitespace-nowrap text-base sm:text-sm'
      }
    >
      {selected?.label ?? status}
    </Chip>
  );
}