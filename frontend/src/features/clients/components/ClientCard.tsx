'use client';

import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Project {
  id: string;
  name: string;
}

interface ClientCardProps {
  clientName: string;
  status: 'active' | 'onHold' | 'inactive';
  projects: Project[];
}

export const ClientCard = ({
  clientName,
  status,
  projects,
}: ClientCardProps) => {
  const statusConfig = {
    active: { label: 'Active', color: 'text-blue-500' },
    onHold: { label: 'On Hold', color: 'text-yellow-500' },
    inactive: { label: 'Inactive', color: 'text-gray-500' },
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
      {/* Client Name and Status */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-gray-800">{clientName}</h3>
        <div className="flex items-center gap-2">
          <span className={`text-3xl ${statusConfig[status].color}`}>•</span>
          <span className="text-sm font-medium text-gray-600">
            {statusConfig[status].label}
          </span>
        </div>
      </div>

      {/* Projects */}
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Project:</p>
        <div className="space-y-1">
          {projects.map((project) => (
            <p key={project.id} className="text-gray-800 font-mono">
              #{project.id}
            </p>
          ))}
        </div>
      </div>

      {/* Note Field */}
      <div>
        <p className="text-sm text-gray-600 mb-2">Note:</p>
        <Textarea
          placeholder="Tap to add text"
          className="min-h-[60px] resize-none"
        />
      </div>

      {/* Change Status Dropdown */}
      <div className="flex justify-center bg-gray-50 rounded-lg py-3">
        <Select defaultValue={status}>
          <SelectTrigger className="w-48 bg-transparent border-none text-gray-500">
            <SelectValue placeholder="Change Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="onHold">On Hold</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
