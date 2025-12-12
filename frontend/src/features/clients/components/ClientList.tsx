'use client';

import { ClientCard } from './ClientCard';

interface Project {
  id: string;
  name: string;
}

type ClientStatus = 'active' | 'onHold' | 'inactive';

interface Client {
  id: string;
  name: string;
  status: ClientStatus;
  projects: Project[];
}

interface ClientListProps {
  clients: Client[];
  onStatusChange?: (clientId: string, newStatus: ClientStatus) => void;
  updatingClientId?: string;
}

export const ClientList = ({ clients, onStatusChange, updatingClientId }: ClientListProps) => {
  return (
    <div className="space-y-4">
      {clients.map((client) => (
        <ClientCard
          key={client.id}
          clientId={client.id}
          clientName={client.name}
          status={client.status}
          projects={client.projects}
          onStatusChange={onStatusChange}
          isUpdating={updatingClientId === client.id}
        />
      ))}
    </div>
  );
};

