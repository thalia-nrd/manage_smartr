'use client';

import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { ClientList } from '@/features/clients/components/ClientList';

// Mock data for display
const mockClients = [
  {
    id: 'client-1',
    name: 'John Doe',
    status: 'active' as const,
    projects: [
      { id: '#########1', name: 'Project 1' },
      { id: '#########2', name: 'Project 2' },
      { id: '#########3', name: 'Project 3' },
    ],
  },
  {
    id: 'client-2',
    name: 'John Doe',
    status: 'active' as const,
    projects: [
      { id: '#########4', name: 'Project 4' },
      { id: '#########5', name: 'Project 5' },
      { id: '#########6', name: 'Project 6' },
    ],
  },
];

const SalesPage = () => {
  return (
    <>
      <EmployeeHeader title="Sales" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Clients" />
        <ClientList clients={mockClients} />
      </main>
    </>
  );
};

export default SalesPage;
