import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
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
    <div className="px-12 py-8 flex flex-col gap-8 h-screen">
      <TopNav />
      <div className="flex gap-12 h-full">
        <Sidebar items={clientMenu} />

        <div id="client-scroll-container" className="w-full px-8 overflow-y-scroll pb-20">{children}</div>
      </div>
    </div>
  );
};

export default ClientLayout;
