'use client';

import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { DeliveryOrderList } from '@/features/orders/components/display/DeliveryOrderList';
import { OrderType } from '@/features/orders/types/orderType';

// Mock data for display
const mockDeliveryOrders: OrderType[] = [
  {
    id: '#########1',
    projectId: 'project-1',
    status: 'delivery',
    orderDate: new Date('2024-01-20'),
    deliveryDate: new Date('2024-01-30'),
    createdAt: new Date('2024-01-20'),
    project: {
      id: 'project-1',
      name: 'Delivery Project 1',
      siteAddress: '789 Delivery St',
      totalCost: 60000,
      numberOfPdfs: 8,
      startDate: new Date('2024-01-10'),
      endDate: new Date('2024-03-10'),
      user: {
        id: 'user-1',
        companyName: 'DEF Construction',
        email: 'client3@example.com',
        name: 'Alice Brown',
        phoneNumber: '555-111-2222',
        address: '789 Delivery St',
        role: 'client',
      },
      salesPerson: {
        id: 'sales-1',
        companyName: 'ManageSmartr',
        email: 'sales@example.com',
        name: 'Jane Smith',
        phoneNumber: '098-765-4321',
        address: '456 Office Blvd',
        role: 'sales',
      },
      orders: [],
      pdfDocuments: [],
    },
    pdfs: [],
    noteMessages: [],
  },
  {
    id: '#########2',
    projectId: 'project-2',
    status: 'delivery',
    orderDate: new Date('2024-01-22'),
    deliveryDate: new Date('2024-02-01'),
    createdAt: new Date('2024-01-22'),
    project: {
      id: 'project-2',
      name: 'Delivery Project 2',
      siteAddress: '321 Route Ave',
      totalCost: 85000,
      numberOfPdfs: 12,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-03-20'),
      user: {
        id: 'user-2',
        companyName: 'GHI Builders',
        email: 'client4@example.com',
        name: 'Bob Wilson',
        phoneNumber: '555-333-4444',
        address: '321 Route Ave',
        role: 'client',
      },
      salesPerson: {
        id: 'sales-1',
        companyName: 'ManageSmartr',
        email: 'sales@example.com',
        name: 'Jane Smith',
        phoneNumber: '098-765-4321',
        address: '456 Office Blvd',
        role: 'sales',
      },
      orders: [],
      pdfDocuments: [],
    },
    pdfs: [],
    noteMessages: [],
  },
  {
    id: '#########3',
    projectId: 'project-3',
    status: 'delivery',
    orderDate: new Date('2024-01-25'),
    deliveryDate: new Date('2024-02-05'),
    createdAt: new Date('2024-01-25'),
    project: {
      id: 'project-3',
      name: 'Delivery Project 3',
      siteAddress: '654 Transit Rd',
      totalCost: 95000,
      numberOfPdfs: 15,
      startDate: new Date('2024-01-20'),
      endDate: new Date('2024-04-01'),
      user: {
        id: 'user-3',
        companyName: 'JKL Construction',
        email: 'client5@example.com',
        name: 'Carol Davis',
        phoneNumber: '555-555-6666',
        address: '654 Transit Rd',
        role: 'client',
      },
      salesPerson: {
        id: 'sales-1',
        companyName: 'ManageSmartr',
        email: 'sales@example.com',
        name: 'Jane Smith',
        phoneNumber: '098-765-4321',
        address: '456 Office Blvd',
        role: 'sales',
      },
      orders: [],
      pdfDocuments: [],
    },
    pdfs: [],
    noteMessages: [],
  },
];

const DriverPage = () => {
  return (
    <>
      <EmployeeHeader title="Driver" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Deliveries" />
        <DeliveryOrderList orders={mockDeliveryOrders} />
      </main>
    </>
  );
};

export default DriverPage;
