'use client';

import { EmployeeHeader } from '@/components/layout/EmployeeHeader';
import { EmployeeSectionHeader } from '@/components/layout/EmployeeSectionHeader';
import { ManufacturingOrderList } from '@/features/orders/components/display/ManufacturingOrderList';
import { OrderType } from '@/features/orders/types/orderType';

// Mock data for display
const mockOrders: OrderType[] = [
  {
    id: '########1',
    projectId: 'project-1',
    status: 'ordered',
    orderDate: new Date('2024-01-15'),
    deliveryDate: new Date('2024-01-25'),
    createdAt: new Date('2024-01-15'),
    project: {
      id: 'project-1',
      name: 'Sample Project 1',
      siteAddress: '123 Main St',
      totalCost: 50000,
      numberOfPdfs: 10,
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-01'),
      user: {
        id: 'user-1',
        companyName: 'ABC Construction',
        email: 'client@example.com',
        name: 'John Doe',
        phoneNumber: '123-456-7890',
        address: '123 Main St',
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
    pdfs: [
      {
        id: 'pdf-1',
        pdfNumber: '12345',
        projectId: 'project-1',
        orderId: '########1',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-10'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
      {
        id: 'pdf-2',
        pdfNumber: '12346',
        projectId: 'project-1',
        orderId: '########1',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-10'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
      {
        id: 'pdf-3',
        pdfNumber: '12347',
        projectId: 'project-1',
        orderId: '########1',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-10'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
    ],
    noteMessages: [],
  },
  {
    id: '########2',
    projectId: 'project-2',
    status: 'ordered',
    orderDate: new Date('2024-01-18'),
    deliveryDate: new Date('2024-01-28'),
    createdAt: new Date('2024-01-18'),
    project: {
      id: 'project-2',
      name: 'Sample Project 2',
      siteAddress: '456 Oak Ave',
      totalCost: 75000,
      numberOfPdfs: 15,
      startDate: new Date('2024-01-05'),
      endDate: new Date('2024-03-15'),
      user: {
        id: 'user-2',
        companyName: 'XYZ Builders',
        email: 'client2@example.com',
        name: 'Mike Johnson',
        phoneNumber: '111-222-3333',
        address: '456 Oak Ave',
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
    pdfs: [
      {
        id: 'pdf-4',
        pdfNumber: '12348',
        projectId: 'project-2',
        orderId: '########2',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-12'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
      {
        id: 'pdf-5',
        pdfNumber: '12349',
        projectId: 'project-2',
        orderId: '########2',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-12'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
      {
        id: 'pdf-6',
        pdfNumber: '12350',
        projectId: 'project-2',
        orderId: '########2',
        name: 'PDF #12345',
        createdAt: new Date('2024-01-12'),
        project: null as any,
        order: null as any,
        editRequests: [],
      },
    ],
    noteMessages: [],
  },
];

const ManufacturerPage = () => {
  return (
    <>
      <EmployeeHeader title="Manufacturer" />
      <main className="container mx-auto px-8 py-8">
        <EmployeeSectionHeader title="Manufacturing Orders" />
        <ManufacturingOrderList orders={mockOrders} />
      </main>
    </>
  );
};

export default ManufacturerPage;
