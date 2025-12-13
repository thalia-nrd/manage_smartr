import React from 'react';
import { UserStatusType } from '@backend/types';
import { cn } from '@/lib/utils';

interface ClientStatusProps {
  status: UserStatusType;
}

const ClientStatus = ({ status }: ClientStatusProps) => {
  const iconClassMap = {
    active: 'bg-blue-500',
    onHold: 'bg-yellow-500',
    inactive: 'bg-red-500',
  };

  const textClassMap = {
    active: 'text-blue-500',
    onHold: 'text-yellow-500',
    inactive: 'text-red-500',
  };

  const statusMap = {
    active: 'Active',
    onHold: 'On Hold',
    inactive: 'Inactive',
  };

  return (
    <div className="flex items-center gap-2">
      <div className={cn('w-1.25 h-1.25 rounded-full', iconClassMap[status])} />
      <span className={cn('text-sm font-extrabold', textClassMap[status])}>
        {statusMap[status]}
      </span>
    </div>
  );
};

export default ClientStatus;
