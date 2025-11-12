'use client';

import { ColorType } from '@/types/color';
import { ColorLabel } from '../ui/color-label';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { PropsWithChildren } from 'react';
import {
  EditRequestStatusType,
  PdfStatusType,
} from '@/features/pdfs/types/pdf';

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
  options,
  onSelect,
  disabled = false,
}: StatusProps) {
  const selected = options?.find((option) => option.value === status);
  const labelColor = selected?.color || color || 'gray';

  const StatusColorLabel = ({ children }: PropsWithChildren) => (
    <ColorLabel
      color={labelColor}
      variant={outline ? 'outline' : 'default'}
      size={size === 'xs' ? 'sm' : 'md'}
    >
      {children}
    </ColorLabel>
  );

  // interactive mode for admins
  if (options && onSelect) {
    return (
      <Select value={status} onValueChange={onSelect} disabled={disabled}>
        <SelectTrigger className="bg-transparent w-fit p-0 min-w-0 rounded-full border-none shadow-none cursor-pointer focus-visible:border-none focus-visible:ring-0">
          <StatusColorLabel>
            <SelectValue>{selected?.label ?? status}</SelectValue>
          </StatusColorLabel>
        </SelectTrigger>

        <SelectContent>
          {options?.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              className="hover:[&_[data-slot=ColorLabel]]:outline hover:[&_[data-slot=ColorLabel]]:outline-3 hover:[&_[data-slot=ColorLabel]]:outline-white hover:[&_[data-slot=ColorLabel]]:shadow"
            >
              <ColorLabel
                color={option.color || labelColor}
                variant={outline ? 'outline' : 'default'}
                size={size === 'xs' ? 'sm' : 'md'}
                className="w-full"
              >
                {option.label}
              </ColorLabel>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  // view-only mode for clients
  return <StatusColorLabel>{selected?.label ?? status}</StatusColorLabel>;
}
