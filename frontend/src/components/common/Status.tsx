'use client';

import { ColorType } from '@/types/color';
import { Chip } from '../ui/chip';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { PropsWithChildren } from 'react';

export interface StatusProps {
  status?: string;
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

  const StatusChip = ({ children }: PropsWithChildren) => (
    <Chip
      color={chipColor}
      variant={outline ? 'outline' : 'default'}
      size={size === 'xs' ? 'sm' : 'md'}
      className={
        (flat
          ? 'rounded-md shadow-none border-none'
          : 'border-2 border-white shadow-sm rounded-full') +
        ' max-w-full flex-shrink overflow-hidden text-ellipsis whitespace-nowrap text-base sm:text-sm'
      }
    >
      {children}
    </Chip>
  );

  // interactive mode for admins
  if (options && onSelect && !disabled) {
    return (
      <Select value={status} onValueChange={onSelect} disabled={disabled}>
        <SelectTrigger className="bg-transparent w-fit p-0 min-w-0 rounded-full border-none shadow-none cursor-pointer focus-visible:border-none focus-visible:ring-0">
          <StatusChip>
            <SelectValue>{selected?.label ?? status}</SelectValue>
          </StatusChip>
        </SelectTrigger>

        <SelectContent>
          <div className="flex flex-col gap-1 p-2">
            {options?.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className={
                  'px-4 py-2 rounded-md font-bold cursor-pointer' +
                  ` bg-${option.color || chipColor}-50 text-${option.color || chipColor}-500`
                }
              >
                {option.label}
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
          : 'border-2 border-white shadow-sm rounded-full') +
        ' w-fit flex-shrink overflow-hidden text-ellipsis whitespace-nowrap text-base sm:text-sm'
      }
    >
      {selected?.label ?? status}
    </Chip>
  );
}
