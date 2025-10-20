import Sidebar from '@/components/layout/Sidebar';
import { CopyIcon, HomeIcon, ReceiptTextIcon, TruckIcon } from 'lucide-react';
import { PropsWithChildren } from 'react';

const clientMenu = [
  {
    label: 'Home',
    icon: <HomeIcon strokeWidth={2.5} />,
    href: '/client',
  },
  {
    label: 'Walls',
    icon: <CopyIcon strokeWidth={2.5} />,
    href: '/client/walls',
  },
  {
    label: 'Order Tracking',
    icon: <TruckIcon strokeWidth={2.5} />,
    href: '/client/orders',
  },
  {
    label: 'Invoices',
    icon: <ReceiptTextIcon strokeWidth={2.5} />,
    href: '/client/invoices',
  },
];

const ClientLayout = ({ children }: PropsWithChildren) => {
  return (
    <div>
      <Sidebar items={clientMenu} />
      {children}
    </div>
  );
};

export default ClientLayout;
