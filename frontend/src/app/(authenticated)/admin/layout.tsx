import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import {
  BriefcaseBusinessIcon,
  HomeIcon,
  IdCardIcon,
  ReceiptTextIcon,
  StickyNoteIcon,
} from 'lucide-react';
import { PropsWithChildren } from 'react';

const adminMenu = [
  {
    label: 'Home',
    icon: <HomeIcon strokeWidth={2.5} />,
    href: '/admin',
  },
  {
    label: 'Clients',
    icon: <BriefcaseBusinessIcon strokeWidth={2.5} />,
    href: '/admin/client',
  },
  {
    label: 'PDF Management',
    icon: <StickyNoteIcon strokeWidth={2.5} />,
    href: '/admin/pdfs',
  },
  {
    label: 'Order Management',
    icon: <ReceiptTextIcon strokeWidth={2.5} />,
    href: '/admin/orders',
  },
  {
    label: 'Emplooyees',
    icon: <IdCardIcon strokeWidth={2.5} />,
    href: '/admin/employee',
  },
];

const AdminLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="px-12 py-8 space-y-8">
      <TopNav />
      <div className="flex gap-12">
        <Sidebar items={adminMenu} />
        <div className="w-full px-8">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
