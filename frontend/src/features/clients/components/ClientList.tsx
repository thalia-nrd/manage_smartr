'use client';

import { ClientCard } from './ClientCard';

interface Project {
  id: string;
  name: string;
}

interface Client {
  id: string;
  name: string;
  status: 'active' | 'onHold' | 'inactive';
  projects: Project[];
}

interface ClientListProps {
  clients: Client[];
}

export const ClientList = ({ clients }: ClientListProps) => {
  return (
    <div className="space-y-4">
      {clients.map((client) => (
        <ClientCard
          key={client.id}
          clientName={client.name}
          status={client.status}
          projects={client.projects}
        />
      ))}
    </div>
  );
};

